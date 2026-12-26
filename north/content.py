"""Content pipeline: HTML processing, navigation context and search indexing."""
from __future__ import annotations

import html
import math
import posixpath
import re
import subprocess
import unicodedata
from datetime import date
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urljoin, urlsplit, urlunsplit

import jieba

from .reading import promote_residual_title
from .urls import get_relative_url

LANGUAGES = ("zh", "en", "ru")
LANGUAGE_LABELS = {"zh": "简体中文", "en": "English", "ru": "Русский"}
SECTIONS = {
    "zh": {"01": "简介", "02": "手册", "03": "配置", "04": "API"},
    "en": {"01": "Introduction", "02": "Handbook", "03": "Configuration", "04": "API"},
    "ru": {"01": "Введение", "02": "Руководство", "03": "Конфигурация", "04": "API"},
}
ICON_SHORTCODE = re.compile(r":(?:material|octicons|fontawesome|simple)-[A-Za-z0-9-]+(?:@[0-9]+)?:")
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})")
INLINE_CODE = re.compile(r"(`+)[^`]*?\1")
CONCORD_BADGE = re.compile(r"<span\b(?=[^>]*\bclass=)[^>]*concord-new-badge[^>]*>.*?</span\s*>", re.I | re.S)
CLASS_ATTR = re.compile(r"\sclass=([\x22\x27])(.*?)\1", re.I | re.S)
MD_LINK_ATTR = re.compile(r"(?P<prefix>\b(?P<name>href|data-doc)\s*=\s*)(?P<quote>[\x22\x27])(?P<value>.*?)(?P=quote)", re.I | re.S)
HEADING = re.compile(r"^h([1-4])$", re.I)
HEADING_TAG = re.compile(r"<h([1-4])\b([^>]*)>(.*?)</h[1-4]\s*>", re.I | re.S)
ID_ATTR = re.compile(r"\bid=([\x22\x27])(.*?)\1", re.I | re.S)
MONTHS = {
    "en": ("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"),
    "ru": ("января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"),
}


class _TextParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.hidden = 0

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag.lower() in {"script", "style", "noscript"}:
            self.hidden += 1

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() in {"script", "style", "noscript"} and self.hidden:
            self.hidden -= 1

    def handle_data(self, data: str) -> None:
        if not self.hidden:
            self.parts.append(data)


class _ContentParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.headings: list[dict] = []
        self.sections: list[dict] = []
        self.paragraphs: list[str] = []
        self._active_sections: list[dict] = []
        self._current_heading: dict | None = None
        self._current_paragraph: list[str] | None = None
        self._hidden = 0
        self._permalink = False

    def handle_starttag(self, tag: str, attrs) -> None:
        tag = tag.lower()
        if tag == "a" and "headerlink" in dict(attrs).get("class", "").split():
            self._permalink = True
            return
        if tag in {"script", "style", "noscript"}:
            self._hidden += 1
            return
        if self._hidden:
            return
        match = HEADING.fullmatch(tag)
        if match:
            level = int(match.group(1))
            while self._active_sections and self._active_sections[-1]["level"] >= level:
                self._active_sections.pop()
            attr_map = dict(attrs)
            heading = {"level": level, "id": attr_map.get("id", ""), "title_parts": [], "parts": []}
            self.headings.append(heading)
            self.sections.append(heading)
            self._active_sections.append(heading)
            self._current_heading = heading
        if tag == "p":
            self._current_paragraph = []

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag == "a" and self._permalink:
            self._permalink = False
            return
        if tag in {"script", "style", "noscript"} and self._hidden:
            self._hidden -= 1
            return
        match = HEADING.fullmatch(tag)
        if match and self._current_heading and self._current_heading["level"] == int(match.group(1)):
            self._current_heading["title"] = _clean_text(" ".join(self._current_heading["title_parts"]))
            self._current_heading = None
        if tag == "p" and self._current_paragraph is not None:
            paragraph = _clean_text(" ".join(self._current_paragraph))
            if paragraph:
                self.paragraphs.append(paragraph)
            self._current_paragraph = None

    def handle_data(self, data: str) -> None:
        if self._hidden or self._permalink:
            return
        self.parts.append(data)
        for section in self._active_sections:
            section["parts"].append(data)
        if self._current_heading is not None:
            self._current_heading["title_parts"].append(data)
        if self._current_paragraph is not None:
            self._current_paragraph.append(data)


def _clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(value)).strip()


def _plain(value: str | None) -> str:
    parser = _TextParser()
    parser.feed(value or "")
    return _clean_text(" ".join(parser.parts))


def _title_key(value: str) -> str:
    return unicodedata.normalize("NFKC", _clean_text(value)).casefold()


def _parse_content(value: str) -> _ContentParser:
    parser = _ContentParser()
    parser.feed(value)
    for heading in parser.headings:
        heading["title"] = heading.get("title") or _clean_text(" ".join(heading["title_parts"]))
        heading["text"] = _clean_text(" ".join(heading["parts"]))
    parser.text = _clean_text(" ".join(parser.parts))
    return parser


def _strip_icon_shortcodes(markdown: str) -> str:
    output = []
    fence_char = None
    fence_size = 0
    for line in markdown.splitlines():
        match = FENCE.match(line)
        if fence_char is not None:
            if match and match.group(1)[0] == fence_char and len(match.group(1)) >= fence_size:
                fence_char = None
                fence_size = 0
            output.append(line)
            continue
        if match:
            fence_char = match.group(1)[0]
            fence_size = len(match.group(1))
            output.append(line)
            continue
        protected = []
        def hold_code(found):
            protected.append(found.group(0))
            return f"\x00{len(protected) - 1}\x00"
        line = INLINE_CODE.sub(hold_code, line)
        line = ICON_SHORTCODE.sub("", line)
        for index, literal in enumerate(protected):
            line = line.replace(f"\x00{index}\x00", literal)
        output.append(line)
    return "\n".join(output)


def _strip_concord_markers(content: str) -> str:
    content = CONCORD_BADGE.sub("", content)
    def clean_classes(match):
        classes = [name for name in match.group(2).split() if not name.startswith("concord-new-")]
        return f" class={match.group(1)}{' '.join(classes)}{match.group(1)}" if classes else ""
    return CLASS_ATTR.sub(clean_classes, content)


def _flatten_toc(items):
    for item in items or []:
        yield item
        yield from _flatten_toc(getattr(item, "children", []))


OVERVIEW_TOPICS = {
    "mixed-port": ("入站端口", "Inbound ports", "Входящие порты"),
    "allow-lan": ("访问与认证", "Access and authentication", "Доступ и аутентификация"),
    "mode": ("运行模式与日志", "Mode and logging", "Режим и журналирование"),
    "unified-delay": ("连接与保活", "Connections and Keep Alive", "Соединения и Keep Alive"),
    "interface-name": ("出站接口", "Outbound interface", "Исходящий интерфейс"),
    "external-controller": ("外部控制", "External control", "Внешнее управление"),
    "dns": ("DNS 与 Hosts", "DNS and hosts", "DNS и hosts"),
    "tun": ("TUN 入站", "TUN inbound", "Входящий TUN"),
    "sniffer": ("域名嗅探", "Domain sniffing", "Сниффинг доменов"),
    "listeners": ("协议入站", "Protocol listeners", "Входящие протоколы"),
    "tunnels": ("转发隧道", "Traffic tunnels", "Туннели трафика"),
    "proxies": ("出站代理", "Outbound proxies", "Исходящие прокси"),
    "proxy-providers": ("代理集合", "Proxy providers", "Провайдеры прокси"),
    "proxy-groups": ("代理组", "Proxy groups", "Группы прокси"),
    "rules": ("路由与子规则", "Routing and sub-rules", "Маршрутизация и подправила"),
    "rule-providers": ("规则集合", "Rule providers", "Провайдеры правил"),
    "geox-url": ("Geo 数据更新", "Geo data updates", "Обновление данных Geo"),
    "profile": ("状态持久化", "Persistent state", "Сохранение состояния"),
    "tls": ("TLS 证书", "TLS certificates", "Сертификаты TLS"),
    "mitm": ("MITM 拦截", "MITM interception", "Перехват MITM"),
    "mesh": ("Mesh 组网", "Mesh networking", "Сеть Mesh"),
    "ntp": ("NTP 时间同步", "NTP time sync", "Синхронизация NTP"),
    "experimental": ("实验性选项", "Experimental options", "Экспериментальные опции"),
    "memory-watchdog": ("内存看门狗", "Memory watchdog", "Контроль памяти"),
}


def _build_toc(headings, logical: str, lang: str):
    from .model import TocItem
    roots = []
    stack = []
    for heading in headings:
        title = heading.get("title", "")
        anchor = heading.get("id", "")
        if not title or not anchor or int(heading["level"]) == 1:
            continue
        link = TocItem(title, anchor, int(heading["level"]))
        link.label = title
        if logical == "config/index.md" and link.level == 3:
            first_field = re.match(r"[a-zA-Z][a-zA-Z0-9-]*", title)
            topics = OVERVIEW_TOPICS.get(first_field.group(0)) if first_field else None
            if topics:
                link.label = topics[LANGUAGES.index(lang)]
        while stack and stack[-1].level >= link.level:
            stack.pop()
        if stack:
            stack[-1].children.append(link)
        else:
            roots.append(link)
        stack.append(link)
    return roots


def _restore_source_heading_ids(fragment: str, toc_items) -> str:
    source_ids = {}
    for item in _flatten_toc(toc_items):
        anchor = getattr(item, "id", "")
        title = _title_key(_plain(getattr(item, "title", "")))
        if anchor and title:
            source_ids.setdefault(title, []).append(anchor)
    used = {}
    def restore(match):
        if ID_ATTR.search(match.group(2)):
            return match.group(0)
        title = _title_key(_plain(match.group(3)))
        candidates = source_ids.get(title, [])
        index = used.get(title, 0)
        if index >= len(candidates):
            return match.group(0)
        used[title] = index + 1
        anchor = html.escape(candidates[index], quote=True)
        attrs = ID_ATTR.sub("", match.group(2))
        attrs = attrs + " id=\"" + anchor + "\""
        return "<h" + match.group(1) + attrs + ">" + match.group(3) + "</h" + match.group(1) + ">"
    return HEADING_TAG.sub(restore, fragment)


def _strip_link_directory_sections(content: str) -> str:
    names = {"目录", "directory", "contents", "table of contents", "содержание", "каталог", "оглавление"}
    headings = list(HEADING_TAG.finditer(content))
    removed = []
    for index, match in enumerate(headings):
        title = _title_key(_plain(match.group(3)))
        id_match = ID_ATTR.search(match.group(2))
        anchor = html.unescape(id_match.group(2)) if id_match else ""
        if title not in names and _title_key(anchor) not in names:
            continue
        level = int(match.group(1))
        end = next((item.start() for item in headings[index + 1:] if int(item.group(1)) <= level), len(content))
        section = content[match.start():end]
        if len(re.findall(r"<a\b", section, re.I)) < 2:
            continue
        removed.append((match.start(), end, anchor))
    for start, end, anchor in reversed(removed):
        marker = ("<span class='anchor-alias' id='" + html.escape(anchor, quote=True) + "'></span>") if anchor else ""
        content = content[:start] + marker + content[end:]
    return content


def _promote_duplicate_page_title(content: str, page, headings: list[dict], logical: str) -> str:
    if logical == "index.md":
        return content
    page_title = _title_key(_plain(getattr(page, "title", "")))
    title_heading = next((heading for heading in headings if heading.get("level") == 1), None)
    first_h1 = next((match for match in HEADING_TAG.finditer(content) if match.group(1) == "1"), None)
    if title_heading and first_h1 and _title_key(title_heading.get("title", "")) == page_title:
        found = ID_ATTR.search(first_h1.group(2))
        anchor = html.unescape(found.group(2)) if found else title_heading.get("id", "")
        if anchor:
            page.north_heading_id = anchor
        content = content[:first_h1.start()] + content[first_h1.end():]

    def demote(match):
        if match.group(1) != "1":
            return match.group(0)
        return "<h2" + match.group(2) + ">" + match.group(3) + "</h2>"

    return HEADING_TAG.sub(demote, content)


def _logical_uri(file) -> str:
    normalized = getattr(file, "norm_src_uri", None)
    if normalized:
        return str(normalized).replace("\\", "/").lstrip("/")
    source = str(getattr(file, "src_uri", getattr(file, "src_path", ""))).replace("\\", "/").lstrip("/")
    return re.sub(r"\.(?:en|ru)(?=\.md$)", "", source, flags=re.I)


def _locale(file, context=None) -> str:
    value = getattr(file, "locale", None)
    if not value and context:
        value = context.get("i18n_page_locale")
    return value if value in LANGUAGES else "zh"


def _route(url: str | None) -> str:
    route = str(url or "").replace("\\", "/").lstrip("/")
    if route in {"", "index.html"}:
        return ""
    if route.endswith("/index.html"):
        return route[:-10]
    return route


def _site_root(config) -> str:
    root = str(getattr(config, "site_url", "") or "").rstrip("/") + "/"
    return root


def _canonical(root: str, route: str) -> str:
    return urljoin(root, route)


def _section(logical: str, lang: str) -> tuple[str, str]:
    if logical == "index.md":
        number = "01"
    elif logical.startswith("handbook/"):
        number = "02"
    elif logical.startswith("api/"):
        number = "04"
    else:
        number = "03"
    return number, SECTIONS[lang][number]


def _find_target_file(page_file, logical: str, lang: str, files):
    alternates = getattr(page_file, "alternates", {}) or {}
    candidate = alternates.get(lang) if hasattr(alternates, "get") else None
    if candidate is not None and _logical_uri(candidate) == logical:
        return candidate
    if _logical_uri(page_file) == logical and _locale(page_file) == lang:
        return page_file
    if files is not None:
        candidates = files.values() if isinstance(files, dict) else files
        for candidate in candidates:
            if _logical_uri(candidate) == logical and _locale(candidate) == lang:
                return candidate
    if candidate is not None and _logical_uri(candidate) == logical:
        return candidate
    return None


def _resolve_md_url(value: str, page_file, current_logical: str, lang: str, files, root_relative: bool, page_url: str) -> str:
    parts = urlsplit(value)
    if parts.scheme or parts.netloc or not parts.path.lower().endswith(".md"):
        return value
    raw_path = unquote(parts.path).replace("\\", "/")
    if root_relative or raw_path.startswith("/"):
        logical = posixpath.normpath(raw_path.lstrip("/"))
    else:
        logical = posixpath.normpath(posixpath.join(posixpath.dirname(current_logical), raw_path))
    if logical == ".." or logical.startswith("../"):
        return value
    logical = re.sub(r"\.(?:en|ru)(?=\.md$)", "", logical, flags=re.I)
    target = _find_target_file(page_file, logical, lang, files)
    if target is None:
        return value
    target_url = _route(target.url)
    if not target_url:
        target_url = "index.html"
    if not root_relative:
        target_url = get_relative_url(target_url, page_url)
    return urlunsplit(("", "", target_url, parts.query, parts.fragment))


def _rewrite_local_markdown_links(content: str, page, files, lang: str, logical: str) -> str:
    def replace(match):
        name = match.group("name").lower()
        value = html.unescape(match.group("value"))
        new_value = _resolve_md_url(value, page.file, logical, lang, files, name == "data-doc", page.url)
        escaped = html.escape(new_value, quote=True).replace("&#x27;", "&#39;")
        quote = match.group("quote")
        return match.group("prefix") + quote + escaped + quote
    return MD_LINK_ATTR.sub(replace, content)


def _reading_time(text: str, lang: str) -> int:
    if lang == "zh":
        count = len([token for token in jieba.cut(text, HMM=False) if token.strip()])
    else:
        count = len(re.findall(r"[\w]+(?:[-_.][\w]+)*", text, flags=re.UNICODE))
    return max(1, math.ceil(count / 220))


def _search_terms(text: str, lang: str) -> list[str]:
    if lang == "zh":
        tokens = jieba.cut_for_search(text)
    else:
        tokens = re.findall(r"[\w]+(?:[-_.][\w]+)*", text, flags=re.UNICODE)
    seen = set()
    result = []
    for token in tokens:
        token = token.casefold().strip()
        if token and token not in seen:
            seen.add(token)
            result.append(token)
    return result


def _nav_items(navigation):
    return getattr(navigation, "items", []) or []


def _item_route(item) -> str:
    file = getattr(item, "file", None)
    url = getattr(file, "url", None) if file is not None else None
    url = url or getattr(item, "url", None)
    if url:
        return _route(url)
    for child in getattr(item, "children", []) or []:
        nested = _item_route(child)
        if nested:
            return nested
    return ""


def _direct_item_route(item) -> str:
    file = getattr(item, "file", None)
    url = getattr(file, "url", None) if file is not None else None
    url = url or getattr(item, "url", None)
    if not url or re.match(r"^[a-z][a-z0-9+.-]*://", str(url), re.I) or str(url).startswith("#"):
        return ""
    return _route(url)


def _leaf_sibling_pagination(navigation, page) -> dict:
    file = getattr(page, "file", None)
    logical = _logical_uri(file) if file is not None else ""
    if not logical or logical == "index.md" or logical.endswith("/index.md"):
        return {"previous": None, "next": None}
    wanted = _route(getattr(page, "url", None))
    if not wanted:
        return {"previous": None, "next": None}

    def leaf_route(item):
        if getattr(item, "children", None):
            return ""
        file = getattr(item, "file", None)
        if file is None:
            return ""
        logical = _logical_uri(file)
        if logical == "index.md" or logical.endswith("/index.md"):
            return ""
        return _direct_item_route(item)

    def walk(items):
        items = list(items or [])
        for item in items:
            children = getattr(item, "children", None) or []
            if _direct_item_route(item) != wanted:
                continue
            if children:
                return True, {"previous": None, "next": None}
            siblings = []
            for sibling in items:
                route = leaf_route(sibling)
                if route:
                    siblings.append((sibling, route))
            position = next((i for i, (_, route) in enumerate(siblings) if route == wanted), -1)
            if position < 0:
                return True, {"previous": None, "next": None}

            def link(entry):
                sibling, route = entry
                title = _plain(getattr(sibling, "title", None))
                if not title:
                    title = _plain(getattr(getattr(sibling, "file", None), "title", None))
                if not title:
                    title = route.rstrip("/").split("/")[-1]
                return {"title": title, "url": route}

            return True, {
                "previous": link(siblings[position - 1]) if position > 0 else None,
                "next": link(siblings[position + 1]) if position + 1 < len(siblings) else None,
            }
        for item in items:
            found, result = walk(getattr(item, "children", None) or [])
            if found:
                return found, result
        return False, {"previous": None, "next": None}

    return walk(_nav_items(navigation))[1]


def _find_breadcrumbs(navigation, page) -> list[dict]:
    wanted = _route(getattr(page, "url", None))
    def walk(items, ancestors):
        for item in items or []:
            title = _plain(getattr(item, "title", None))
            route = _item_route(item)
            current = ancestors + ([{"title": title, "url": route}] if title else [])
            file = getattr(item, "file", None)
            item_route = _route(getattr(file, "url", None) if file is not None else getattr(item, "url", None))
            if item_route == wanted and wanted:
                return current
            found = walk(getattr(item, "children", []) or [], current)
            if found:
                return found
        return None
    return walk(_nav_items(navigation), []) or []


class ContentProcessor:
    def __init__(self, config) -> None:
        self.config = config
        self.project_root = config.project_root
        self.prototype_root = config.prototype_pages_root
        self.prototypes = set(config.prototype_pages)
        self.page_dates: dict[str, str] = {}
        self.search_docs: dict[str, dict] = {}

    def prepare_dates(self) -> None:
        self.page_dates = self._collect_page_dates()

    def _prototype_content(self, logical: str, lang: str) -> str | None:
        if logical not in self.prototypes:
            return None
        relative = PurePosixPath(logical).with_suffix(".html")
        source = self.prototype_root / lang / Path(*relative.parts)
        if not source.is_file():
            return None
        return source.read_text(encoding="utf-8")

    def _collect_page_dates(self) -> dict[str, str]:
        try:
            docs_rel = self.config.docs_dir.resolve().relative_to(self.project_root).as_posix()
        except ValueError:
            docs_rel = "docs"
        try:
            proto_rel = self.prototype_root.resolve().relative_to(self.project_root).as_posix()
        except ValueError:
            proto_rel = "prototype/pages"
        try:
            result = subprocess.run(
                [
                    "git", "-C", str(self.project_root), "-c", "core.quotepath=false",
                    "log", "--pretty=format:\x1e%as", "--name-only", "--no-renames",
                    "--", docs_rel, proto_rel,
                ],
                check=True, capture_output=True, text=True, encoding="utf-8",
                errors="replace", timeout=60,
            )
        except (OSError, subprocess.SubprocessError):
            return {}
        dates: dict[str, str] = {}
        current = ""
        for line in result.stdout.split("\n"):
            if not line:
                continue
            if line.startswith("\x1e"):
                value = line[1:].strip()
                current = value if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value) else ""
                continue
            if current:
                dates.setdefault(line, current)
        return dates

    def _source_paths(self, page, logical: str, lang: str) -> list[str]:
        root = self.project_root
        paths: list[str] = []
        source = getattr(page.file, "abs_src_path", None)
        if not source:
            source = posixpath.join(str(self.config.docs_dir), str(getattr(page.file, "src_uri", "")))
        try:
            paths.append(Path(source).resolve().relative_to(root).as_posix())
        except (OSError, ValueError):
            pass
        if logical in self.prototypes:
            relative = PurePosixPath(logical).with_suffix(".html")
            prototype = self.prototype_root / lang / Path(*relative.parts)
            if prototype.is_file():
                try:
                    paths.append(prototype.resolve().relative_to(root).as_posix())
                except (OSError, ValueError):
                    pass
        return paths

    def _updated_info(self, page, logical: str, lang: str) -> dict | None:
        paths = self._source_paths(page, logical, lang)
        stamps = [(path, self.page_dates[path]) for path in paths if path in self.page_dates]
        if not stamps:
            return None
        value = max(stamp for _, stamp in stamps)
        try:
            day = date.fromisoformat(value)
        except ValueError:
            return None
        if lang == "zh":
            display = f"{day.year}年{day.month}月{day.day}日"
            label = "更新于"
            title = f"本页最后更新于 {display}"
        elif lang == "ru":
            display = f"{day.day} {MONTHS['ru'][day.month - 1]} {day.year} г."
            label = "Обновлено"
            title = f"Страница обновлена {display}"
        else:
            display = f"{MONTHS['en'][day.month - 1]} {day.day}, {day.year}"
            label = "Updated"
            title = f"Page last updated {display}"
        return {"iso": value, "display": display, "label": label, "title": title}

    def _record_page(self, page, content: str, logical: str, lang: str) -> None:
        parsed = _parse_content(content)
        title = _plain(getattr(page, "title", None)) or next((item["title"] for item in parsed.headings if item.get("title")), logical)
        text = parsed.text
        route = _route(getattr(page, "url", None)) or "index.html"
        location = route
        self.search_docs[location] = {"title": title, "text": text, "location": location, "lang": lang, "terms": _search_terms(title + " " + text, lang)}
        for heading in parsed.headings:
            if not heading.get("id") or not heading.get("title"):
                continue
            heading_location = f"{route}#{heading['id']}"
            heading_text = heading.get("text") or heading["title"]
            self.search_docs[heading_location] = {"title": heading["title"], "text": heading_text, "location": heading_location, "lang": lang, "terms": _search_terms(heading["title"] + " " + heading_text, lang)}

    def process_page(self, page, files, lang: str) -> str:
        logical = _logical_uri(page.file)
        fragment = self._prototype_content(logical, lang)
        if fragment is not None:
            content = _restore_source_heading_ids(fragment, page.toc)
        else:
            content = page.content
        content = _strip_concord_markers(content)
        content = _rewrite_local_markdown_links(content, page, files, lang, logical)
        content = _strip_link_directory_sections(content)
        parsed = _parse_content(content)
        content = _promote_duplicate_page_title(content, page, parsed.headings, logical)
        parsed = _parse_content(content)
        page.toc = _build_toc(parsed.headings, logical, lang)
        self._record_page(page, content, logical, lang)
        page.content = content
        promote_residual_title(page)
        return page.content

    def north_context(self, page, nav, lang: str) -> dict:
        logical = _logical_uri(page.file)
        number, section = _section(logical, lang)
        pagination = _leaf_sibling_pagination(nav, page)
        previous_page, next_page = pagination["previous"], pagination["next"]
        root = _site_root(self.config)
        languages = []
        for code in LANGUAGES:
            target = page.file.alternates.get(code)
            if target is None and code == lang:
                target = page.file
            if target is None:
                continue
            route = _route(getattr(target, "url", None))
            languages.append({"code": code, "label": LANGUAGE_LABELS[code], "url": route, "canonical_url": _canonical(root, route), "active": code == lang})
        title = _plain(getattr(page, "title", None))
        meta = getattr(page, "meta", {}) or {}
        description = _plain(str(meta.get("description", ""))) if meta.get("description") else ""
        if not description:
            content = getattr(page, "content", "") or ""
            parsed = _parse_content(content)
            description = next((paragraph for paragraph in parsed.paragraphs if len(paragraph) > 20), parsed.text[:240])
        description = description[:320].strip()
        explicit_standfirst = _plain(str(meta.get("standfirst", ""))) if meta.get("standfirst") else ""
        authored_html_pages = {"config/general.md", "config/mitm/modules/surge/script.md"}
        standfirst = explicit_standfirst or ("" if logical in authored_html_pages else description)
        route = _route(getattr(page, "url", None))
        page.canonical_url = _canonical(root, route)
        is_home = logical == "index.md"
        return {
            "lang": lang,
            "logical": logical,
            "is_home": is_home,
            "title": title,
            "page_heading_id": getattr(page, "north_heading_id", ""),
            "description": description,
            "standfirst": standfirst,
            "section": section,
            "section_number": number,
            "previous_page": previous_page,
            "next_page": next_page,
            "toc_count": sum(1 for _ in _flatten_toc(page.toc)),
            "reading_time": _reading_time(_plain(getattr(page, "content", "") or ""), lang),
            "languages": languages,
            "breadcrumbs": _find_breadcrumbs(nav, page),
            "stats": {"stars": None, "forks": None},
            "prototype": logical in self.prototypes,
            "updated": self._updated_info(page, logical, lang),
        }
