"""Post-build checks for local links in the rendered HTML."""
from __future__ import annotations

import posixpath
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class _PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.links: list[tuple[str, str, str]] = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id"):
            self.ids.add(values["id"])
        if tag == "a" and values.get("name"):
            self.ids.add(values["name"])
        for key in ("href", "src"):
            value = values.get(key)
            if value:
                self.links.append((tag, key, value))


def validate_output(site_dir: Path, site_url: str) -> tuple[list[str], list[str]]:
    site_dir = site_dir.resolve()
    files = {path.relative_to(site_dir).as_posix() for path in site_dir.rglob("*") if path.is_file()}
    html_files = sorted(name for name in files if name.endswith(".html"))
    parsers: dict[str, _PageParser] = {}
    for name in html_files:
        parser = _PageParser()
        parser.feed((site_dir / name).read_text(encoding="utf-8", errors="replace"))
        parser.close()
        parsers[name] = parser
    prefix = urlsplit(site_url).path or "/"
    if not prefix.endswith("/"):
        prefix = prefix.rsplit("/", 1)[0] + "/"
    file_errors: list[str] = []
    anchor_errors: list[str] = []
    for name, parser in parsers.items():
        directory = posixpath.dirname(name)
        for tag, key, raw in parser.links:
            value = raw.strip()
            if not value or value.startswith("//"):
                continue
            parts = urlsplit(value)
            if parts.scheme or parts.netloc:
                continue
            if value.startswith("#"):
                fragment = unquote(value[1:])
                if fragment and fragment not in parser.ids:
                    anchor_errors.append(f"{name}: missing anchor {value}")
                continue
            path = unquote(parts.path)
            if not path:
                if parts.fragment:
                    fragment = unquote(parts.fragment)
                    if fragment and fragment not in parser.ids:
                        anchor_errors.append(f"{name}: missing anchor #{fragment}")
                continue
            if path.startswith("/"):
                if path.startswith(prefix):
                    rel = path[len(prefix):]
                else:
                    rel = path.lstrip("/")
            else:
                rel = posixpath.normpath(posixpath.join(directory, path))
            rel = rel.lstrip("/")
            if rel == ".." or rel.startswith("../"):
                file_errors.append(f"{name}: link escapes site root: {value}")
                continue
            if path.endswith("/") or rel in ("", "."):
                target = posixpath.normpath(posixpath.join(rel, "index.html")) if rel not in ("", ".") else "index.html"
            else:
                target = rel
            if target not in files:
                file_errors.append(f"{name}: missing local target {value} -> {target}")
                continue
            if parts.fragment and target.endswith(".html"):
                fragment = unquote(parts.fragment)
                target_parser = parsers.get(target)
                if fragment and target_parser is not None and fragment not in target_parser.ids:
                    anchor_errors.append(f"{name}: {value} -> missing anchor #{fragment} in {target}")
    return file_errors, anchor_errors
