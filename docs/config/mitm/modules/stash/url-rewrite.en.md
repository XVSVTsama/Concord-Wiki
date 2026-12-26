# url-rewrite {#http-url-rewrite}

`http.url-rewrite` matches the full URL with a regex and can transparently rewrite, redirect, or directly reject requests. `rewrite` is an alias of `url-rewrite`. The configuration is a list of strings, each item one rule:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## `^http://example\.com/ https://example.com/ 302` {#url-rewrite-form}

Each item usually consists of three parts: a URL regex, replacement text, and an action; the three are separated by whitespace and none may contain whitespace. For actions that do not need replacement text, only two parts — the regex and the action — may be written; action names are case-insensitive. The regex search-matches the full URL, and rules are checked in order, executing only the first matching rule. On replacement, only the first fragment of the URL matched by the regex is replaced, and syntax such as `$1`, `${1}`, `$0`, and `$$` is supported.

Rejections and redirects produce the response directly without entering later processing; `transparent` / `header` rewrite the URL and continue processing, and `mock` also matches against the new, rewritten URL.

## reject {#reject}

The replacement text may be omitted or written as `-`. The request is rejected, returning an empty-body 404 response just like a rule matching `REJECT`.

## reject-200 {#reject-200}

The replacement text may be omitted or written as `-`; it answers with status 200 and an empty body.

## reject-img {#reject-img}

The replacement text may be omitted or written as `-`; it returns a 1×1 GIF with status 200.

## reject-dict {#reject-dict}

The replacement text may be omitted or written as `-`; it returns `{}` with status 200 (`application/json`).

## reject-array {#reject-array}

The replacement text may be omitted or written as `-`; it returns `[]` with status 200 (`application/json`).

## 302 {#302}

The replacement text is required; it returns a 302 redirect with `Location` set to the replacement result and an empty body.

## 307 {#307}

The replacement text is required; it returns a 307 redirect with `Location` set to the replacement result and an empty body.

## transparent {#transparent}

The replacement text is required. The request URL is rewritten and forwarding continues without returning a redirect to the client.

## header {#header}

The replacement text is required. Like `transparent`, it rewrites the request URL and continues forwarding without returning a redirect.
