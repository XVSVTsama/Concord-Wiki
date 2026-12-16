---
description: "Concord MITM rewrite line header-rewrite: adding, deleting, and replacing request and response headers."
---

# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#header-rewrite}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

## <span class="concord-new-field">Direction prefix</span> {#header-rewrite-direction}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

The direction prefix defaults to `http-request`. Prefixes and action names are case-insensitive.

## <span class="concord-new-field">Execution order</span> {#header-rewrite-order}

All matching lines run in list order. Later lines see the head as earlier lines changed it.

## <span class="concord-new-field">Value takes the rest of the line</span> {#header-rewrite-value-to-end}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

The value in `header-add` and `header-replace` takes all remaining text to the end of the line and may contain spaces.

## <span class="concord-new-field">Regex replacement</span> {#header-rewrite-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

Regex replacement may reference capture groups. When the target header of `header-replace-regex` is absent or does not match, the head is unchanged.

## <span class="concord-new-field">Header name case</span> {#header-rewrite-name-case}

Header actions look headers up by name case-insensitively.

## <span class="concord-new-field">Whole-head replacement</span> {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

After whole-head replacement, the request method and path and the response status code may differ from the originals, and the path starts with `/`. The target host remains the original host.

## <span class="concord-new-field">header-add</span> {#header-add}

Append a header. An existing header of the same name stays alongside, not overwritten

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## <span class="concord-new-field">header-replace</span> {#header-replace}

Replace all values of the named header with this one. The headers stay unchanged when that header was not there to begin with

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

## <span class="concord-new-field">header-del</span> {#header-del}

Delete all values of the named header. The headers stay unchanged when it was not there to begin with

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

## <span class="concord-new-field">header-replace-regex</span> {#header-replace-regex}

Regex-replace each value of the named header, replacing every match in the value

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

## <span class="concord-new-field">header-text-replace</span> {#header-text-replace}

Regex-replace the whole header text, replacing every match; the method, path, status code, and headers may be changed

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```
