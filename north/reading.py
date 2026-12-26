"""Render atomic reading terms without changing source code or destinations."""
from __future__ import annotations

from html import escape, unescape
from html.parser import HTMLParser
import re

from markupsafe import Markup

PHRASES = (
    "DNS over HTTP/3", "DNS over HTTPS", "DNS over HTTP", "DNS over TLS",
    "DNS over QUIC", "TCP Keep Alive", "HTTP CONNECT", "TLS Client Hello",
    "User Agent", "Proxy Provider", "Rule Provider", "Proxy Group",
    "IP Rewrite", "URL Rewrite", "Header Rewrite", "Body Rewrite",
    "Map Local", "Shadow TLS", "Happy Eyeballs", "WebSocket",
)
TERM = re.compile(
    r"(?<![A-Za-z0-9_])(?:" + "|".join(re.escape(term) for term in PHRASES)
    + r"|[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)+)(?![A-Za-z0-9_])", re.I
)
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
BLOCKED = {"pre", "code", "script", "style", "textarea", "kbd", "svg"}


class ReadingTerms(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.output = []
        self.stack = []

    def handle_starttag(self, tag, attrs):
        self.output.append(self.get_starttag_text())
        if tag not in VOID:
            values = dict(attrs)
            blocked = tag in BLOCKED or "reading-term" in values.get("class", "").split()
            self.stack.append((tag, blocked))

    def handle_startendtag(self, tag, attrs):
        self.output.append(self.get_starttag_text())

    def handle_endtag(self, tag):
        self.output.append(f"</{tag}>")
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        if any(blocked for _, blocked in self.stack):
            self.output.append(data)
        else:
            self.output.append(TERM.sub(lambda match: "<span class='reading-term'>" + escape(match.group()) + "</span>", data))

    def handle_entityref(self, name):
        self.output.append("&" + name + ";")

    def handle_charref(self, name):
        self.output.append("&#" + name + ";")

    def handle_comment(self, data):
        self.output.append("<!--" + data + "-->")

    def handle_decl(self, data):
        self.output.append("<!" + data + ">")


def reading_html(content):
    parser = ReadingTerms()
    parser.feed(str(content))
    parser.close()
    return Markup("".join(parser.output))


def reading_title(title):
    return reading_html(escape(str(title)))


def title_key(value):
    value = unescape(str(value))
    value = re.sub(r"<a\b[^>]*>\s*\u00b6\s*</a>", "", value, flags=re.I)
    return re.sub(r"\s+", "", unescape(re.sub(r"<[^>]*>", "", value))).casefold()


class HeadingAnchor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.anchor = ""

    def handle_starttag(self, tag, attrs):
        if re.fullmatch(r"h[1-6]", tag):
            self.anchor = dict(attrs).get("id", "")


def promote_residual_title(page) -> str:
    """Promote a residual leading title even when its spacing differs."""
    content = page.content
    match = re.match(r"\A\s*<h([1-6])\b([^>]*)>(.*?)</h\1>", content, re.S | re.I)
    if not match or title_key(match.group(3)) != title_key(page.title):
        return content
    anchor_parser = HeadingAnchor()
    anchor_parser.feed(match.group(0))
    if anchor_parser.anchor:
        page.north_heading_id = anchor_parser.anchor
    items = page.toc
    if items:
        first = items[0]
        if title_key(first.title) == title_key(page.title):
            page.toc = list(first.children) + list(items[1:])
    page.content = content[match.end():]
    return page.content
