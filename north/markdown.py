"""Markdown rendering and front matter handling."""
from __future__ import annotations

import html
import re
from copy import deepcopy

import markdown
import yaml

try:
    import pymdownx.superfences as _superfences
except Exception:  # pragma: no cover - optional import handled at build time
    _superfences = None

from .model import TocItem

YAML_RE = re.compile(r"^-{3}[ \t]*\n(.*?\n)(?:\.{3}|-{3})[ \t]*\n", re.UNICODE | re.DOTALL)
HEADERLINK_RE = re.compile(
    r"<a\b[^>]*\bclass\s*=\s*([\"\x27])[^\"\x27]*\bheaderlink\b[^\"\x27]*\1[^>]*>.*?</a\s*>",
    re.I | re.S,
)
TAG_RE = re.compile(r"<[^>]+>")


def split_front_matter(text: str) -> tuple[str, dict]:
    meta: dict = {}
    match = YAML_RE.match(text)
    if match:
        try:
            data = yaml.safe_load(match.group(1))
        except Exception:
            return text, {}
        if isinstance(data, dict):
            meta = data
            text = text[match.end():].lstrip("\n")
    return text, meta


def _prepare_extension_configs(config) -> dict:
    extension_configs = deepcopy(config.markdown_extension_configs)
    superfences = extension_configs.get("pymdownx.superfences")
    if isinstance(superfences, dict):
        fences = superfences.get("custom_fences")
        if isinstance(fences, list):
            for fence in fences:
                if not isinstance(fence, dict):
                    continue
                fmt = fence.get("format")
                if isinstance(fmt, str):
                    fn = getattr(_superfences, fmt, None) if _superfences is not None else None
                    if fn is None:
                        raise ValueError(f"Unknown superfences custom fence format: {fmt}")
                    fence["format"] = fn
    return extension_configs


def render_markdown(text: str, config) -> tuple[str, list[dict]]:
    md = markdown.Markdown(
        extensions=list(config.markdown_extensions),
        extension_configs=_prepare_extension_configs(config),
    )
    rendered = md.convert(text)
    tokens = getattr(md, "toc_tokens", []) or []
    return rendered, tokens


def toc_from_tokens(tokens: list[dict]) -> list[TocItem]:
    items: list[TocItem] = []
    for token in tokens or []:
        item = TocItem(
            str(token.get("name", "")),
            str(token.get("id", "")),
            int(token.get("level", 1)),
        )
        item.children = toc_from_tokens(token.get("children", []) or [])
        items.append(item)
    return items


def heading_to_text(value: str) -> str:
    value = HEADERLINK_RE.sub("", value)
    value = TAG_RE.sub("", value)
    return re.sub(r"\s+", " ", html.unescape(value)).strip()


def extract_title(rendered: str) -> str | None:
    match = re.match(r"\s*<h1\b[^>]*>(.*?)</h1\s*>", rendered, re.I | re.S)
    if not match:
        return None
    title = heading_to_text(match.group(1))
    return title or None
