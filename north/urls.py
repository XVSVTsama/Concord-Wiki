"""URL helpers shared by the templates and content pipeline."""
from __future__ import annotations

import posixpath
from functools import lru_cache
from urllib.parse import urlsplit


@lru_cache(maxsize=None)
def _norm_parts(path: str) -> list[str]:
    if not path.startswith("/"):
        path = "/" + path
    path = posixpath.normpath(path)[1:]
    return path.split("/") if path else []


def get_relative_url(url: str, other: str) -> str:
    """Return *url* relative to *other*, both slash-separated site paths."""
    dirname, _, basename = other.rpartition("/")
    if "." in basename:
        other = dirname

    other_parts = _norm_parts(other)
    dest_parts = _norm_parts(url)
    common = 0
    for a, b in zip(other_parts, dest_parts):
        if a != b:
            break
        common += 1

    rel_parts = [".."] * (len(other_parts) - common) + dest_parts[common:]
    relurl = "/".join(rel_parts) or "."
    return relurl + "/" if url.endswith("/") else relurl


@lru_cache(maxsize=None)
def _get_norm_url(path: str) -> tuple[str, int]:
    if not path:
        path = "."
    elif "\\" in path:
        path = path.replace("\\", "/")
    parsed = urlsplit(path)
    if parsed.scheme or parsed.netloc or path.startswith(("/", "#")):
        return path, -1
    norm = posixpath.normpath(path) + "/"
    relative_level = 0
    while norm.startswith("../", relative_level * 3):
        relative_level += 1
    return path, relative_level


def normalize_url(path: str, page_url: str | None = None, base: str = "") -> str:
    """Normalize a template URL relative to the current page or a base path."""
    path, relative_level = _get_norm_url(path)
    if relative_level == -1:
        return path
    if page_url is not None:
        result = get_relative_url(path, page_url)
        if relative_level > 0:
            result = "../" * relative_level + result
        return result
    return posixpath.join(base, path)
