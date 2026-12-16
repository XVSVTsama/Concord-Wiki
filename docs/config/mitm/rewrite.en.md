---
description: "Concord MITM rewrite lines: url-rewrite, header-rewrite, body-rewrite, map-local and request-body-mock syntax."
---

# <span class="concord-new-title">Rewrite lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

Rewrite lines go in the five lists under `mitm`, one line each. Blank lines and lines starting with `#` are skipped.

A request passes in order through request header rewrite, URL rewrite and Map Local, request body mock, request body rewrite, and request scripts.
A response passes in order through response header rewrite, response body rewrite, and response scripts.

A line written wrong is reported as a warning when the configuration loads; that line does not take effect, and the other lines are unaffected.
A broken regex, an unknown action name, and a missing required part all count as written wrong.

## Common syntax

| Form | Meaning |
|---|---|
| Space-separated fields | Fields within a line are separated by spaces or tabs |
| `"…"` | A fragment in double quotes is one field and may contain spaces; the quotes themselves are removed |
| `\"` | Inside quotes only `\"` is unescaped to `"`; other backslashes stay as written, so a regex can contain `\d` directly |
| `data="…"` | A quoted value after `=` may contain spaces and keeps the quotes inside it, so JSON can be written directly: `data="{"k":1}"` |
| URL regex | Searched against the whole URL string, not matched against all of it; write `^` to anchor the start |
| Case | Regexes are case-sensitive by default; write `(?i)` for case-insensitive |

Replacement text (URL replacement, header regex replacement, whole-head replacement, body regex replacement) can reference capture groups:

| Reference | Expands to |
|---|---|
| `$1`, `$2`, … | Capture group 1, 2, …; empty when the group did not participate |
| `${name}` | The content of the named capture group `(?<name>…)` |
| `$&` or `$0` | The whole matched text |
| `` $` `` | The text before the match |
| `$'` | The text after the match |
| `$_` | The whole text being replaced |
| `$$` | A literal `$` |

A reference to a group number or name that does not exist is kept literally, so `$9` and `${x}` come out as written.

## Header conditions

`header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock`, and HTTP scripts
can carry a header condition after the URL regex and before the action.
`url-rewrite` cannot; see its `url-and-header` form.

| Condition | Where it can be used | Meaning |
|---|---|---|
| `request-head <regex>` | Request and response rules | The regex matches the request header text |
| `response-head <regex>` | Response rules only | The regex matches the response header text; on a request rule the line is an error |

- Both conditions can be written together; both must match for the rule to run.
  Writing the same condition twice makes the line an error.
- Condition names are case-insensitive.
- The match target is the whole header text: the request line or status line first,
  then one `Name: value` per line, with CRLF line endings and a final blank line.
  Header names are written in capitalized form, such as `Content-Type`.
- The request line holds only the method, path, and version, such as
  `GET /api/list?page=1 HTTP/1.1`, without the host; the host is in the `Host:` line right after it.
  A status line looks like `HTTP/1.1 404 Not Found`.
- Rules for each stage are selected at the start of the stage; conditions see the headers
  as the stage began, and rewrites within the stage do not change what they see.

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

The example adds `X-Seen: yes` to the response only when the request carries
`X-App-Version: 2.x` and the response status is 200.

## <span class="concord-new-field">url-rewrite</span>

Only the first matching line runs; later `url-rewrite` lines are not consulted.
Action names are lowercase only.

| Form | Meaning |
|---|---|
| `<URL regex> <replacement URL>` | The default action `header`: rewrite the URL and keep sending |
| `<URL regex> <replacement URL> header\|302\|307` | The same, with the action after the replacement URL |
| `<URL regex> <reject action>` | A reject action; no replacement URL needed |
| `<URL regex> _ <reject action>` or `<URL regex> <reject action> _` | `_` stands in for the replacement URL; same effect |
| `<URL regex> url <action> [replacement URL]` | The action follows `url` |
| `<URL regex> <header regex> url-and-header <action> [replacement URL]` | After the URL matches, the header regex must also match the request header text; both must match |

The replacement URL replaces only the matched part; the unmatched text before and after stays.
It can reference capture groups; see Common syntax.
`header`, `302`, and `307` require a replacement URL; a missing one or `_` makes the line an error.
More fields than the forms above also make the line an error, as does a second field
that is neither an action name nor followed by one.

| Action | Value | Meaning |
|---|---|---|
| `header` | Replacement URL required | Rewrite the request URL and keep sending, without telling the client. If the result is not an http/https URL, a warning is logged and the original URL is used |
| `302` | Replacement URL required | Answer 302 with `Location` set to the replacement URL and an empty body |
| `307` | Replacement URL required | Answer 307; otherwise the same as `302` |
| `reject` | None | Answer 404 with an empty body; nothing goes upstream |
| `reject-200` | None | Answer 200 with an empty body |
| `reject-img`, `reject-tinygif` | None | Answer 200 with a 1×1 GIF, `Content-Type: image/gif` |
| `reject-dict` | None | Answer 200 with `{}`, `Content-Type: application/json` |
| `reject-array` | None | Answer 200 with `[]`, `Content-Type: application/json` |

After a successful `header` rewrite, Map Local lines are selected again against the new URL;
`url-rewrite` itself does not run again.
Rejects and redirects answer directly and do not enter Map Local or later stages.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header-rewrite</span>

```text
[http-request|http-response] <URL regex> [header conditions…] <action> …
```

The direction prefix defaults to `http-request`. The prefix and action names are case-insensitive.
All matching lines run in list order; later lines see the headers earlier lines changed.

| Action | Value | Meaning |
|---|---|---|
| `header-add <name> <value>` | The value is all remaining text to the end of the line and may contain spaces | Append a header. An existing header of the same name stays alongside |
| `header-replace <name> <value>` | Value as above | Replace all values of the named header with this one. Does nothing when the header is absent |
| `header-del <name>` | — | Delete all values of the named header. Does nothing when absent |
| `header-replace-regex <name> <regex> <replacement>` | The replacement can reference capture groups | Regex-replace each value of the named header, replacing every match in the value. Unchanged when the header is absent or nothing matches; a value whose replacement is not a valid header value is kept as it was |
| `header-text-replace <regex> <replacement>` | The replacement can reference capture groups | Regex-replace the whole header text, replacing every match; the method, path, status code, and headers can be changed |

- Header names are case-insensitive.
- `Content-Length` and `Transfer-Encoding` cannot be rewritten with single-header actions;
  writing one makes the line an error. A whole-head replacement that changes them has them restored.
- An invalid header name or value makes the line an error; it does not take effect.
- Whole-head limits: a request can change only the method and path (the path must start with `/`);
  the target host cannot change, and a `Host` line naming another host keeps the original host.
  A response can change only the status code.
  If the replacement result is not a valid head (a line without a colon, an invalid
  method/path/status code, and so on), the whole rule does nothing and the headers stay as they were.

```text
^https://api\.example\.com/ header-add X-Client concord
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-response ^https://api\.example\.com/ header-del X-Powered-By
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

## <span class="concord-new-field">body-rewrite</span>

The direction prefix is required; a missing or wrong one makes the line an error.
All matching lines run in list order; later lines see the body earlier lines changed.
A compressed body is decoded before matching, and a rewritten body no longer carries `Content-Encoding`.
A body that is not UTF-8 text is not rewritten and passes through as it came.

### Regex form

```text
http-request|http-response <URL regex> [header conditions…] <body regex> <replacement> [<body regex> <replacement> …]
```

| Position | Meaning |
|---|---|
| Body regex and replacement | Given in pairs, several pairs allowed; pairs run in order, each seeing the previous pair's result |
| Matching | Multiline mode: `^` and `$` match at line starts and ends; `.` still does not cross lines — write `(?s)` for that |
| Replacement scope | Every match in the body is replaced; the replacement can reference capture groups |
| Regex or replacement with spaces | Wrap it in double quotes |

An odd number of fields (a regex missing its replacement) makes the line an error.

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### jq form

```text
http-request-jq|http-response-jq <URL regex> [header conditions…] <jq expression>
```

| Position | Meaning |
|---|---|
| jq expression | All remaining text to the end of the line; may contain spaces and quotes. One pair of quotes around the whole expression is removed |
| Input | The body must be a single JSON value; a non-JSON body is skipped and passes through as it came |
| Output | The first value the expression gives, serialized as the new body; no output (such as `empty`) leaves the body as it came |

An expression that does not compile makes the line an error; it does not take effect.
An evaluation error at runtime, JSON nesting reaching 128 levels, or the whole stage
running past 5 seconds leaves the body as it came, discarding rewrites already made in the stage.

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

## <span class="concord-new-field">map-local</span> {#map-local}

Only the first matching line runs; it answers directly with local data and the request does not go upstream.

```text
<URL regex> [request-head <regex>] data-type=<type> data=<data> [status-code=<code>] [header=<headers>]
```

Parameters can be in any order; parameter names are case-insensitive.
A parameter not in `name=value` form makes the line an error; an unknown parameter name
is ignored, so a spelling mistake reports nothing. A repeated parameter takes the last value.

| Parameter | Value | Meaning |
|---|---|---|
| `data-type` | `text`, `json`, `base64`, `tiny-gif`, `file`, lowercase only | Where the body comes from; see the table below. Defaults to `file`; any other value makes the line an error |
| `data` | Depends on `data-type` | The body data. Unused with `tiny-gif` and may be omitted; otherwise defaults to empty |
| `status-code` | An integer from 200 to 999 | The response status code, default 200. Out of range or not a number makes the line an error |
| `header` | See below | The response headers. Without a `Content-Type` among them, the `data-type` default is used |

| `data-type` | What `data` means | Default `Content-Type` |
|---|---|---|
| `text` | A text body, answered as written | `text/plain; charset=utf-8` |
| `json` | A text body, answered as written; not checked for valid JSON | `application/json` |
| `base64` | A base64-encoded body, decoded before answering; a decode failure makes the line an error | `application/octet-stream` |
| `tiny-gif` | Unused; always answers a 1×1 GIF | `image/gif` |
| `file` | A file name in the resource directory (`mitm/resources/` under the home directory) | Inferred from the extension, or `application/octet-stream` if unknown |

Extension inference for `file` covers avif, css, gif, htm/html, jpeg/jpg, js/mjs, json, pdf,
png, svg, wasm, webp, xml, and txt. A file that does not exist or is outside the resource
directory makes the line not take effect.

`header` has two forms:

| Form | Meaning |
|---|---|
| `header="Name: value\|Name2: value2"` | With a `:` present it is read this way; several headers are separated by `\|` |
| `header=<base64>` | Without a `:`, it is base64-decoded and the headers are separated by newlines |

The same header name can appear several times; all are answered.
An entry without a colon, or with an invalid name or value, makes the line an error.

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

The parameters are the same as `map-local`, but without `status-code`; writing one makes the line an error.
Only the first matching line runs; its data is sent upstream as the request body,
including for requests that originally had no body.

- `header` is overlaid onto the request headers: same-name request headers are removed
  first, then these are added; without a `Content-Type`, the `data-type` default is added
  the same way. `Content-Encoding`, `Transfer-Encoding`, and `Trailer` are removed,
  and the length is recomputed for the new body.
- With `data-type=file`, a file that cannot be read at request time skips the line;
  the original request body is sent.
- Subsequent request body rewrites and request scripts see the replaced body.

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```
