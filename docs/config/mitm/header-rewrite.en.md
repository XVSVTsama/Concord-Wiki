---
description: "Concord MITM rewrite line header-rewrite: adding, deleting, and replacing request and response headers."
---

# header-rewrite {#header-rewrite}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

## Direction prefix {#header-rewrite-direction}

When the direction prefix is omitted, the rule applies to the request side by default, that is, `http-request`; the response side requires an explicit `http-response`. Both direction prefixes and action names are case-insensitive.

## Execution order {#header-rewrite-order}

All matching lines are applied in list order, and later lines operate on the headers modified by earlier lines.

## Value takes the rest of the line {#header-rewrite-value-to-end}

`header-add` and `header-replace` take all remaining content on the line after the action name and header name as the value, so the value may contain spaces.

## Regex replacement {#header-rewrite-regex}

The replacement text of a regular-expression replacement may reference capture groups. If the header specified by `header-replace-regex` does not exist or does not match the regular expression, the header content is left unchanged.

## Header name case {#header-rewrite-name-case}

Header names are looked up and matched case-insensitively.

## Whole-head replacement {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

Whole-head replacement can change the request method, path, and headers, as well as the response status line and headers, but the request path must start with `/`. The target host the request is sent to stays the same; if `Host` is changed to another host, it is restored to the original host, and `Content-Length` or `Transfer-Encoding` cannot be rewritten via whole-head replacement.

## header-add {#header-add}

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

Appends another header value with the same name. If a header with that name already exists, both coexist and the old value is not overwritten.

## header-replace {#header-replace}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

Replaces all existing values of that header with the single value given here; if the request or response did not originally have this header, nothing is added and the headers stay as they were.

## header-del {#header-del}

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

Removes all header values under that name; nothing changes when the header was not present.

## header-replace-regex {#header-replace-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

Performs the regular-expression replacement on each value of the same-name header one by one; all matches within each value are replaced.

## header-text-replace {#header-text-replace}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```

Treats the entire header text (including the start line and all header lines) as a string and performs a regular-expression replacement of all matches; thus the request method, path, and the response status code and headers can all be rewritten together.
