"""Page, file, navigation and table-of-contents models."""
from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urljoin


@dataclass
class TocItem:
    title: str
    id: str
    level: int
    children: list["TocItem"] = field(default_factory=list)
    label: str = ""

    def __post_init__(self) -> None:
        if not self.label:
            self.label = self.title

    @property
    def url(self) -> str:
        return "#" + self.id


@dataclass
class File:
    src_uri: str
    norm_src_uri: str
    locale: str
    dest_path: str
    url: str
    abs_src_path: Path
    alternates: dict[str, "File"] = field(default_factory=dict)

    @property
    def name(self) -> str:
        stem = Path(self.src_uri).stem
        return "index" if stem == "README" else stem


class Page:
    children = None
    is_page = True
    is_section = False
    is_link = False

    def __init__(self, file: File, config) -> None:
        self.file = file
        self.meta: dict = {}
        self.markdown: str | None = None
        self.content = ""
        self.toc: list[TocItem] = []
        self.title: str | None = None
        self.explicit_title = False
        self.north_heading_id = ""
        self.canonical_url = ""
        self.edit_url = self._make_edit_url(config)
        self.active = False
        self.starred = False
        self.parent = None

    @property
    def url(self) -> str:
        value = self.file.url
        if value in (".", "./"):
            return ""
        return value

    def _make_edit_url(self, config):
        if not config.edit_uri:
            return None
        edit_uri = config.edit_uri
        if not edit_uri.endswith("/"):
            edit_uri += "/"
        file_edit_uri = edit_uri + self.file.src_uri
        repo_url = config.repo_url or ""
        if repo_url and not file_edit_uri.startswith(("?", "#")) and not repo_url.endswith("/"):
            repo_url += "/"
        return urljoin(repo_url, file_edit_uri)


class Section:
    is_page = False
    is_section = True
    is_link = False

    def __init__(self, title: str, children: list) -> None:
        self.title = title
        self.children = children
        self.active = False
        self.starred = False
        self.file = None
        self.parent = None


class Link:
    is_page = False
    is_section = False
    is_link = True
    children = None

    def __init__(self, title: str, url: str) -> None:
        self.title = title
        self.url = url
        self.active = False
        self.starred = False
        self.file = None
        self.parent = None


class Nav:
    def __init__(self, items: list, pages: list, homepage) -> None:
        self.items = items
        self.pages = pages
        self.homepage = homepage
