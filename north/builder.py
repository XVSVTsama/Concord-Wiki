"""Build the standalone documentation site."""
from __future__ import annotations

import gzip
import hashlib
import json
import posixpath
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote, urljoin, urlsplit
from xml.sax.saxutils import escape as xml_escape

from .config import ConfigError, load_config
from .content import (
    ContentProcessor,
    _canonical,
    _route,
    _site_root,
    _strip_icon_shortcodes,
)
from .markdown import extract_title, render_markdown, split_front_matter, toc_from_tokens
from .model import File, Link, Nav, Page, Section
from .templates import config_view, get_env
from .urls import get_relative_url
from .validate import validate_output


def _dest_path(logical: str, locale: str, default_locale: str) -> str:
    directory, filename = posixpath.split(logical)
    stem = filename[:-3] if filename.lower().endswith(".md") else filename
    if stem.lower() in ("index", "readme"):
        tail = posixpath.join(directory, "index.html") if directory else "index.html"
    else:
        tail = posixpath.join(directory, stem, "index.html") if directory else posixpath.join(stem, "index.html")
    prefix = "" if locale == default_locale else locale + "/"
    return prefix + tail


def _file_url(dest_path: str) -> str:
    if posixpath.basename(dest_path) == "index.html":
        dirname = posixpath.dirname(dest_path)
        url = (dirname or ".") + "/"
    else:
        url = dest_path
    return quote(url, safe="/")


def _discover_sources(config) -> dict[str, dict[str, str]]:
    locales = {language.locale for language in config.languages}
    default_locale = config.default_language.locale
    group: dict[str, dict[str, str]] = {}
    for path in sorted(config.docs_dir.rglob("*.md")):
        rel = path.relative_to(config.docs_dir).as_posix()
        directory, filename = posixpath.split(rel)
        stem, extension = posixpath.splitext(filename)
        locale = default_locale
        logical = rel
        localized = False
        if "." in stem:
            base, suffix = stem.rsplit(".", 1)
            if suffix in locales:
                locale = suffix
                localized = True
                logical = posixpath.join(directory, base + extension) if directory else base + extension
        entry = group.setdefault(logical, {})
        if locale in entry:
            raise ConfigError(f"Conflicting source files for locale {locale}: {entry[locale]} and {rel}")
        if locale == default_locale and localized:
            raise ConfigError(f"Locale-suffixed default-language source is not supported: {rel}")
        entry[locale] = rel
    return group


def _build_files(config, group: dict[str, dict[str, str]], warnings: list[str]):
    default_locale = config.default_language.locale
    build_languages = config.build_languages
    files_by_locale: dict[str, dict[str, File]] = {}
    pages_by_locale: dict[str, dict[str, Page]] = {}
    for language in build_languages:
        locale = language.locale
        files: dict[str, File] = {}
        pages: dict[str, Page] = {}
        for logical in sorted(group):
            entry = group[logical]
            if locale in entry:
                src_rel = entry[locale]
            elif config.fallback_to_default and default_locale in entry:
                src_rel = entry[default_locale]
                warnings.append(f"Missing {locale} source for {logical}; falling back to {default_locale}")
            else:
                warnings.append(f"Missing {locale} source for {logical}")
                continue
            dest = _dest_path(logical, locale, default_locale)
            file = File(
                src_uri=src_rel,
                norm_src_uri=logical,
                locale=locale,
                dest_path=dest,
                url=_file_url(dest),
                abs_src_path=(config.docs_dir / src_rel).resolve(),
            )
            files[logical] = file
            pages[logical] = Page(file, config)
        files_by_locale[locale] = files
        pages_by_locale[locale] = pages
    for logical in group:
        for language in build_languages:
            file = files_by_locale[language.locale].get(logical)
            if file is None:
                continue
            alternates = {}
            for other in build_languages:
                target = files_by_locale[other.locale].get(logical)
                if target is not None:
                    alternates[other.locale] = target
            file.alternates = alternates
    return files_by_locale, pages_by_locale


def _build_nav(config, language, pages: dict[str, Page], warnings: list[str]) -> Nav:
    def translate(title: str) -> str:
        return language.nav_translations.get(title, title)

    marked_pages = set(config.nav_marks.pages)
    marked_sections = set(config.nav_marks.sections)
    found_pages: set[str] = set()
    found_sections: set[str] = set()

    def page_for(path, title):
        raw_path = str(path).strip()
        normalized = raw_path.replace("\\", "/").lstrip("/")
        lookup = posixpath.normpath(normalized)
        page = pages.get(lookup)
        if page is None:
            if re.match(r"^[a-z][a-z0-9+.-]*://", raw_path, re.I) or raw_path.startswith(("mailto:", "tel:", "#", "//")):
                return Link(title or raw_path, raw_path)
            warnings.append(f"Navigation reference {raw_path!r} was not found for locale {language.locale!r}")
            return None
        if title is not None:
            page.title = title
            page.explicit_title = True
        if lookup in marked_pages:
            page.starred = True
            found_pages.add(lookup)
        return page

    def node(item):
        if isinstance(item, str):
            return page_for(item, None)
        if isinstance(item, dict):
            if len(item) == 1:
                key, value = next(iter(item.items()))
                title = translate(str(key))
                if isinstance(value, str):
                    return page_for(value, title)
                if isinstance(value, list):
                    children = [node(child) for child in value]
                    section = Section(title, [child for child in children if child is not None])
                    if str(key) in marked_sections:
                        section.starred = True
                        found_sections.add(str(key))
                    return section
                if isinstance(value, dict):
                    children = []
                    for subkey, subvalue in value.items():
                        child = node({subkey: subvalue})
                        if isinstance(child, list):
                            children.extend(chunk for chunk in child if chunk is not None)
                        elif child is not None:
                            children.append(child)
                    return Section(title, children)
            results = []
            for key, value in item.items():
                child = node({key: value})
                if isinstance(child, list):
                    results.extend(chunk for chunk in child if chunk is not None)
                elif child is not None:
                    results.append(child)
            return results
        return None

    items = []
    for entry in config.nav:
        child = node(entry)
        if isinstance(child, list):
            items.extend(chunk for chunk in child if chunk is not None)
        elif child is not None:
            items.append(child)

    def flatten(items):
        for item in items:
            if isinstance(item, Page):
                yield item
            for child in getattr(item, "children", None) or []:
                yield from flatten([child])

    def find_home(items):
        for item in items:
            if isinstance(item, Page) and getattr(item.file, "norm_src_uri", "") == "index.md":
                return item
            children = getattr(item, "children", None) or []
            found = find_home(children)
            if found is not None:
                return found
        return None

    for missing in sorted(marked_pages - found_pages):
        warnings.append(
            f"Navigation mark page {missing!r} was not found for locale {language.locale!r}"
        )
    for missing in sorted(marked_sections - found_sections):
        warnings.append(
            f"Navigation mark section {missing!r} was not found for locale {language.locale!r}"
        )

    homepage = find_home(items) or pages.get("index.md")
    return Nav(items, list(flatten(items)), homepage)


def _all_items(items):
    result = []
    for item in items:
        result.append(item)
        result.extend(_all_items(getattr(item, "children", None) or []))
    return result


def _find_path(items, target, ancestors):
    for item in items:
        path = ancestors + [item]
        if item is target:
            return path
        children = getattr(item, "children", None) or []
        found = _find_path(children, target, path)
        if found is not None:
            return found
    return None


def _activate_page(nav, page) -> None:
    for item in _all_items(nav.items):
        item.active = False
    for item in _find_path(nav.items, page, []) or []:
        item.active = True


def _fallback_title(page: Page) -> str:
    if page.file.norm_src_uri == "index.md":
        return "Home"
    value = page.file.name.replace("-", " ").replace("_", " ")
    return value.capitalize() if value.lower() == value else value


def _asset_version(assets_dir: Path) -> str:
    digest = hashlib.sha256()
    if assets_dir.is_dir():
        for path in sorted(assets_dir.rglob("*")):
            if path.is_file():
                digest.update(path.relative_to(assets_dir).as_posix().encode("utf-8"))
                digest.update(b"\0")
                digest.update(path.read_bytes())
    return digest.hexdigest()[:12]


def _prepare_site_dir(config) -> None:
    site_dir = config.site_dir.resolve()
    project_root = config.project_root.resolve()
    docs_dir = config.docs_dir.resolve()
    templates_dir = config.templates_dir.resolve()
    if site_dir == Path("/") or site_dir == project_root or site_dir in project_root.parents:
        raise ConfigError(f"Refusing to use unsafe output directory: {site_dir}")
    if site_dir == docs_dir or docs_dir in site_dir.parents or site_dir == templates_dir or templates_dir in site_dir.parents:
        raise ConfigError(f"Output directory overlaps source files: {site_dir}")
    if site_dir.exists():
        if site_dir.is_dir() and not site_dir.is_symlink():
            shutil.rmtree(site_dir)
        else:
            site_dir.unlink()
    site_dir.mkdir(parents=True, exist_ok=True)


def _source_lastmod(config, page, fallback: str, cache: dict) -> str:
    source = page.file.abs_src_path
    if source in cache:
        return cache[source]
    result = fallback
    try:
        relative = source.relative_to(config.project_root.resolve()).as_posix()
        output = subprocess.run(
            ["git", "log", "-1", "--format=%cs", "--", relative],
            cwd=config.project_root, capture_output=True, text=True, timeout=30,
        )
        date = output.stdout.strip()
        if output.returncode == 0 and re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
            result = date
    except (OSError, ValueError, subprocess.SubprocessError):
        pass
    cache[source] = result
    return result


def _write_sitemap(config, pages_by_locale, build_languages) -> None:
    root = _site_root(config)
    build_date = datetime.now(timezone.utc).date().isoformat()
    lastmod_cache: dict = {}
    parts = [
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
        "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\">",
    ]
    locales = [language.locale for language in build_languages]
    for language in build_languages:
        pages = sorted(pages_by_locale[language.locale].values(), key=lambda page: page.url)
        for page in pages:
            parts.append("    <url>")
            parts.append("        <loc>" + xml_escape(page.canonical_url) + "</loc>")
            parts.append("        <lastmod>" + _source_lastmod(config, page, build_date, lastmod_cache) + "</lastmod>")
            for code in locales:
                target = page.file.alternates.get(code)
                if target is None:
                    continue
                href = urljoin(root, _route(target.url))
                parts.append("        <xhtml:link rel=\"alternate\" hreflang=\"" + xml_escape(code) + "\" href=\"" + xml_escape(href, {"\"": "&quot;"}) + "\"/>")
            parts.append("    </url>")
    parts.append("</urlset>")
    content = "\n".join(parts) + "\n"
    (config.site_dir / "sitemap.xml").write_text(content, encoding="utf-8")
    with open(config.site_dir / "sitemap.xml.gz", "wb") as handle:
        with gzip.GzipFile(fileobj=handle, mode="wb", mtime=int(time.time())) as gz:
            gz.write(content.encode("utf-8"))


def build_site(config_path, site_dir_override=None, strict: bool = False) -> int:
    start = time.monotonic()
    try:
        config = load_config(config_path, site_dir_override)
    except ConfigError as exc:
        print(f"ERROR - {exc}", file=sys.stderr)
        return 1
    if not config.docs_dir.is_dir():
        print(f"ERROR - Documentation directory not found: {config.docs_dir}", file=sys.stderr)
        return 1
    if not config.templates_dir.is_dir():
        print(f"ERROR - Template directory not found: {config.templates_dir}", file=sys.stderr)
        return 1
    print(f"INFO - Building documentation to directory: {config.site_dir}")
    warnings: list[str] = []
    errors: list[str] = []
    try:
        group = _discover_sources(config)
        files_by_locale, pages_by_locale = _build_files(config, group, warnings)
    except ConfigError as exc:
        print(f"ERROR - {exc}", file=sys.stderr)
        return 1
    build_languages = config.build_languages
    navs_by_locale = {}
    for language in build_languages:
        navs_by_locale[language.locale] = _build_nav(config, language, pages_by_locale[language.locale], warnings)

    processor = ContentProcessor(config)
    processor.prepare_dates()
    for language in build_languages:
        locale = language.locale
        files = files_by_locale[locale]
        pages = pages_by_locale[locale]
        for logical in sorted(pages):
            page = pages[logical]
            try:
                source_text = page.file.abs_src_path.read_text(encoding="utf-8")
                markdown_text, meta = split_front_matter(source_text)
                page.meta = meta
                markdown_text = _strip_icon_shortcodes(markdown_text)
                rendered, tokens = render_markdown(markdown_text, config)
                page.markdown = markdown_text
                page.toc = toc_from_tokens(tokens)
                if not page.explicit_title:
                    meta_title = meta.get("title") if isinstance(meta, dict) else None
                    if meta_title is not None:
                        page.title = str(meta_title)
                    else:
                        page.title = extract_title(rendered) or _fallback_title(page)
                page.content = rendered
                processor.process_page(page, files, locale)
            except Exception as exc:
                errors.append(f"Error reading page {page.file.src_uri}: {exc}")

    try:
        _prepare_site_dir(config)
        env = get_env(config.templates_dir)
        asset_version = _asset_version(config.templates_dir / "assets")
        for language in build_languages:
            locale = language.locale
            config_context = config_view(config, language)
            nav = navs_by_locale[locale]
            pages = pages_by_locale[locale]
            for logical in sorted(pages):
                page = pages[logical]
                _activate_page(nav, page)
                north = processor.north_context(page, nav, locale)
                context = {
                    "nav": nav,
                    "pages": list(pages.values()),
                    "base_url": get_relative_url(".", page.url),
                    "config": config_context,
                    "page": page,
                    "north": north,
                    "asset_version": asset_version,
                }
                template_name = "main.html"
                if isinstance(page.meta, dict) and page.meta.get("template"):
                    template_name = str(page.meta["template"])
                template = env.get_template(template_name)
                output = template.render(context)
                destination = config.site_dir / page.file.dest_path
                destination.parent.mkdir(parents=True, exist_ok=True)
                destination.write_text(output, encoding="utf-8")
        default_locale = config.default_language.locale
        default_config = config_view(config, config.default_language)
        for template_name in config.static_templates:
            template = env.get_template(template_name)
            if posixpath.basename(template_name) == "404.html":
                base_url = urlsplit(config.site_url or "/").path
            else:
                base_url = get_relative_url(".", template_name)
            context = {
                "nav": navs_by_locale.get(default_locale),
                "pages": list(pages_by_locale.get(default_locale, {}).values()),
                "base_url": base_url,
                "config": default_config,
                "page": None,
                "asset_version": asset_version,
            }
            output = template.render(context)
            destination = config.site_dir / template_name
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_text(output, encoding="utf-8")
        theme_assets = config.templates_dir / "assets"
        if theme_assets.is_dir():
            shutil.copytree(theme_assets, config.site_dir / "assets", dirs_exist_ok=True)
        for path in sorted(config.docs_dir.rglob("*")):
            if not path.is_file() or path.suffix.lower() == ".md":
                continue
            rel = path.relative_to(config.docs_dir)
            destination = config.site_dir / rel
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, destination)
        payload = {
            "docs": sorted(processor.search_docs.values(), key=lambda item: (item["lang"], item["location"])),
            "generated": datetime.now(timezone.utc).isoformat(),
        }
        (config.site_dir / "reader-search.json").write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        _write_sitemap(config, pages_by_locale, build_languages)
        file_errors, _anchor_errors = validate_output(config.site_dir, config.site_url)
        warnings.extend(file_errors)
    except Exception as exc:
        print(f"ERROR - {exc}", file=sys.stderr)
        return 1

    for warning in warnings:
        print(f"WARNING - {warning}", file=sys.stderr)
    for error in errors:
        print(f"ERROR - {error}", file=sys.stderr)
    if errors:
        print("ERROR - Site build failed with errors", file=sys.stderr)
        return 1
    if strict and warnings:
        print(f"ERROR - Aborted with {len(warnings)} warning(s) in strict mode", file=sys.stderr)
        return 1
    print(f"INFO - Documentation built in {time.monotonic() - start:.2f} seconds")
    return 0
