---
description: "Concord MITM rewrite lines: url-rewrite, header-rewrite, body-rewrite, map-local and request-body-mock syntax."
---

# <span class="concord-new-title">Rewrite lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

The following line in `mitm.url-rewrite` replaces an ad endpoint's
response with an empty JSON object:

```text
^https://ads\.example\.com/ reject-dict
```

The HTTPS host is in [`hostname`](index.md#hostname), and the device
trusts the CA; plaintext HTTP is not decrypted.

- The five kinds of rewrites are in the five lists under `mitm`, one line
  each. A list may contain blank lines and comment lines starting
  with `#`.
- A request passes in order through request header rewrite, URL rewrite
  and Map Local, request body mock, request body rewrite, and request
  scripts. A response passes in order through response header rewrite,
  response body rewrite, and response scripts.
- `url-rewrite`, `map-local`, and `request-body-mock` run only the first
  matching line. `header-rewrite` and `body-rewrite` all run in list
  order, and later lines see what earlier lines changed.

## <span class="concord-new-field">Common syntax</span> {#通用语法}

- Fields are separated by spaces or tabs.
- A fragment in double quotes is one field and may contain spaces; the
  quotes themselves are removed.
- Inside quotes, only `\"` is unescaped to `"`; other backslashes stay as
  written, and a regex may contain `\d` directly.
- In the `data="…"` form, the quoted value after `=` may contain spaces
  and keeps the quotes inside it; JSON is written as `data="{"k":1}"`.
- A line matches when its URL regex matches any part of the whole URL;
  `^` limits the match to the start.
- Regexes are case-sensitive by default. `(?i)` means case-insensitive.

URL replacement, header regex replacement, whole-head replacement, and
body regex replacement use these references:

| Reference | Expands to |
|---|---|
| `$1`, `$2`, … | Capture group 1, 2, …; empty when the group did not participate in the match |
| `${name}` | The content of the named capture group `(?<name>…)` |
| `$&` or `$0` | The whole matched text |
| `` $` `` | The text before the match |
| `$'` | The text after the match |
| `$_` | The whole text being replaced |
| `$$` | A literal `$` |

## <span class="concord-new-field">Header conditions</span> {#头部条件}

`header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock`, and
HTTP scripts carry a header condition after the URL regex and before the
action. The corresponding `url-rewrite` form is `url-and-header`.

| Condition | Where it appears and what it is judged against |
|---|---|
| `request-head <regex>` | Request and response rules may carry it; judged against the request header text |
| `response-head <regex>` | Response rules may carry it; judged against the response header text |

Both conditions may appear together, and both must match for the rule to
run; each condition appears at most once. Condition names are
case-insensitive.

A header condition is judged against the following text: the first line
is the request line or status line, then one `Name: value` per line, with
CRLF line endings and a final blank line. Header names in that text are
in capitalized form, such as `Content-Type`. The request line holds only the
method, path, and version, such as `GET /api/list?page=1 HTTP/1.1`,
without the host; the host is in the `Host:` line right after it. A status
line looks like `HTTP/1.1 404 Not Found`.

Within one stage, every line's header conditions are judged against
the headers as the stage began; rewrites that run earlier in the stage do
not change the headers later lines' conditions are judged against.

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

This line adds `X-Seen: yes` to the response when the request carries
`X-App-Version: 2.x` and the response status is 200.

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

The first line rewrites the URL and keeps sending; the second answers
with a 307 redirect; the third answers directly with a 1×1 GIF, without
going upstream.

Only the first matching line runs. Action names are lowercase only.

| Form | Description |
|---|---|
| `<URL regex> <replacement URL>` | The default action `header`: rewrite the URL and keep sending |
| `<URL regex> <replacement URL> header\|302\|307` | The same, with the action after the replacement URL |
| `<URL regex> <reject action>` | A reject action, without a replacement URL |
| `<URL regex> _ <reject action>` or `<URL regex> <reject action> _` | `_` stands in for the replacement URL; same effect |
| `<URL regex> url <action> [replacement URL]` | The action follows `url` |
| `<URL regex> <header regex> url-and-header <action> [replacement URL]` | Runs when both the URL and the request header text match |

The replacement URL replaces only the matched part; the unmatched text
before and after stays, and capture groups may be referenced. The
replacement URL for `header`, `302`, and `307` is required and is not
`_`.

| Action | Result |
|---|---|
| `header` | Rewrite the request URL and keep sending, without telling the client |
| `302` | Answer 302, with `Location` set to the replacement URL and an empty body |
| `307` | Answer 307; otherwise the same as `302` |
| `reject` | Answer with a 404 empty response; nothing goes upstream |
| `reject-200` | Answer with a 200 empty response |
| `reject-img`, `reject-tinygif` | Answer 200 with a 1×1 GIF, `Content-Type: image/gif` |
| `reject-dict` | Answer 200 with `{}`, `Content-Type: application/json` |
| `reject-array` | Answer 200 with `[]`, `Content-Type: application/json` |

`header`, `302`, and `307` carry a replacement URL; reject actions do
not carry one.

After a `header` rewrite, Map Local matching is judged against the new
URL; `url-rewrite` does not run again. Rejects and redirects answer
directly, and Map Local and later stages no longer run.

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

The following two lines add `X-Client: concord` to requests and delete
`X-Powered-By` from responses, respectively:

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
[http-request|http-response] <URL regex> [header conditions…] <action> …
```

The direction prefix defaults to `http-request`. The prefix and action
names are case-insensitive. All matching lines run in list order, and
later lines see the headers earlier lines changed.

| Action | Result |
|---|---|
| `header-add <name> <value>` | Append a header. An existing header of the same name stays alongside, not overwritten |
| `header-replace <name> <value>` | Replace all values of the named header with this one. The headers stay unchanged when that header was not there to begin with |
| `header-del <name>` | Delete all values of the named header. The headers stay unchanged when it was not there to begin with |
| `header-replace-regex <name> <regex> <replacement>` | Regex-replace each value of the named header, replacing every match in the value |
| `header-text-replace <regex> <replacement>` | Regex-replace the whole header text, replacing every match; the method, path, status code, and headers may be changed |

The value in `header-add` and `header-replace` is all remaining text to
the end of the line and may contain spaces. Regex replacements may
reference capture groups. The headers stay unchanged when the target
header of `header-replace-regex` is absent or nothing matches.

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

- Header actions look headers up by name case-insensitively.
- After a whole-head replacement, a request's method and path and a
  response's status code may differ from the original values, the path
  starts with `/`, and the target host is still the original host.

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

The following line sets `vip` to `true` and `level` to `9` in the
response JSON:

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

The direction prefix is required. All matching lines run in list order,
and later lines see the body earlier lines changed. A compressed body
takes part in matching and rewriting as its decoded text; the rewritten
body is UTF-8 text and carries no `Content-Encoding`.

### <span class="concord-new-field">Regex form</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

```text
http-request|http-response <URL regex> [header conditions…] <body regex> <replacement> [<body regex> <replacement> …]
```

Body regexes and replacements appear in pairs, and there may be several
pairs; they run pair by pair in order, each pair seeing the previous
pair's result. `^` and `$` match at each line's start and end,
respectively; `.` does not cross lines, and `(?s)` means
crossing lines. Every match in the body is replaced, and the replacement
may reference capture groups. A regex or replacement containing spaces is
wrapped in double quotes.

### <span class="concord-new-field">jq form</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

```text
http-request-jq|http-response-jq <URL regex> [header conditions…] <jq expression>
```

The jq expression is all remaining text to the end of the line and may
contain spaces and quotes; when the whole thing is wrapped in one pair of
quotes, the quotes are removed. The body is a single JSON value. The
first value the expression gives becomes the new body; with no output,
such as `empty`, the body stays as it was. The body
JSON nesting limit is 128 levels, and the whole-stage time limit is
5 seconds.

## <span class="concord-new-field">map-local</span> {#map-local}

The following line returns fixed JSON for a config endpoint:

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Only the first matching line runs, and the request does not go upstream.

```text
<URL regex> [request-head <regex>] data-type=<type> data=<data> [status-code=<code>] [header=<headers>]
```

Parameters may be in any order, and parameter names are case-insensitive.
A parameter takes the `name=value` form. When the same parameter appears
several times, the last one is the one that takes effect.

| Parameter | Values and default |
|---|---|
| `data-type` | `text`, `json`, `base64`, `tiny-gif`, `file`, lowercase only; default `file` |
| `data` | The body data; what it means depends on `data-type`. With `tiny-gif` this parameter does not affect the answer and may be omitted; otherwise it defaults to empty |
| `status-code` | An integer from 200 to 999, default 200 |
| `header` | The response headers. Without a `Content-Type` among them, the `data-type` default is used |

| `data-type` | What `data` means | Default `Content-Type` |
|---|---|---|
| `text` | A text body, answered as written | `text/plain; charset=utf-8` |
| `json` | A text body, answered as written | `application/json` |
| `base64` | A base64-encoded body, decoded before answering | `application/octet-stream` |
| `tiny-gif` | `data` does not affect the answer; always answers a 1×1 GIF | `image/gif` |
| `file` | A file name in the resource directory (`mitm/resources/` under the home directory) | Depends on the extension; other extensions give `application/octet-stream` |

The extension-based default `Content-Type` for `file` covers avif, css,
gif, htm/html, jpeg/jpg, js/mjs, json, pdf, png, svg, wasm, webp, xml,
and txt.

`header` has two forms:

- when the value contains a `:`, each `|`-separated part becomes one
  response header, as in `header="Name: value|Name2: value2"`;
- when the value contains no `:`, each line of the base64-decoded result
  becomes one response header, as in `header=<base64>`.

The same header name may appear several times, and all of them stay in
the answer.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

The parameters are the same as [`map-local`](#map-local), and the
parameter set does not contain `status-code`. Only the first matching
line runs; its data is sent upstream as the request body, including for
requests that originally had no body.

- In the request headers sent upstream, the headers given by `header`
  replace original request headers of the same name; without a
  `Content-Type`, the request carries the `data-type` default.
  `Content-Encoding`, `Transfer-Encoding`, and `Trailer` no longer
  appear, and the length matches the new body.
- Subsequent request body rewrites and request scripts see the replaced
  body.
