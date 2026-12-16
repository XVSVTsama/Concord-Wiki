---
description: "Concord MITM rewrite lines: url-rewrite, header-rewrite, body-rewrite, map-local and request-body-mock syntax."
---

# <span class="concord-new-title">Rewrite lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

Rewrite lines suit changes with a clear target, without writing a script
for them. First pick a kind by what you want to do:

| What you want to do | Which kind to use |
|---|---|
| Change a URL, redirect, reject a request | [`url-rewrite`](#url-rewrite) |
| Add, remove, or change request or response headers | [`header-rewrite`](#header-rewrite) |
| Change a request or response body, including JSON | [`body-rewrite`](#body-rewrite) |
| Answer with local data without going upstream | [`map-local`](#map-local) |
| Replace the request body, then keep sending it upstream | [`request-body-mock`](#request-body-mock) |

For example, the line below replaces an ad endpoint's response with an
empty JSON object:

```text
^https://ads\.example\.com/ reject-dict
```

Put it in `mitm.url-rewrite`. For HTTPS you also need the host written
into [`hostname`](index.md#hostname) and the device trusting the CA;
plaintext HTTP needs no decryption.

## Shared rules to know first

- The five kinds of rewrites go in the five lists under `mitm`, one line
  each. Blank lines and lines starting with `#` are ignored.
- A request passes in order through request header rewrite, URL rewrite
  and Map Local, request body mock, request body rewrite, and request
  scripts. A response passes in order through response header rewrite,
  response body rewrite, and response scripts.
- `url-rewrite`, `map-local`, and `request-body-mock` run only the first
  matching line. `header-rewrite` and `body-rewrite` all run in list
  order, and later lines see what earlier lines changed.
- When a line is written wrong, loading the configuration gives a
  warning; that line is skipped and the others continue. A broken regex,
  an unknown action name, and a missing required part all count as
  written wrong.

## Common syntax {#通用语法}

Most rewrite lines separate fields with spaces. Remember the points below
and you are mostly covered:

- Fields are separated by spaces or tabs.
- A fragment in double quotes is one field and may contain spaces; the
  quotes themselves are removed.
- Inside quotes, only `\"` is unescaped to `"`; other backslashes stay as
  written, so a regex can contain `\d` directly.
- In forms like `data="…"`, the quoted value after `=` may contain spaces
  and keeps the quotes inside it, so JSON can be written directly as
  `data="{"k":1}"`.
- A URL regex is searched against the whole URL, not matched against all
  of it. To anchor the start, write `^`.
- Regexes are case-sensitive by default; write `(?i)` when you do not
  want that.

### Referencing capture groups in replacement text

URL replacement, header regex replacement, whole-head replacement, and
body regex replacement can all use these references:

| Reference | Expands to |
|---|---|
| `$1`, `$2`, … | Capture group 1, 2, …; empty when the group did not participate in the match |
| `${name}` | The content of the named capture group `(?<name>…)` |
| `$&` or `$0` | The whole matched text |
| `` $` `` | The text before the match |
| `$'` | The text after the match |
| `$_` | The whole text being replaced |
| `$$` | A literal `$` |

A reference to a group number or name that does not exist comes out
literally, as in `$9` and `${x}`.

## Header conditions {#头部条件}

When the URL alone is not enough, you can also require the request or
response headers to meet a condition. `header-rewrite`, `body-rewrite`,
`map-local`, `request-body-mock`, and HTTP scripts can all carry a header
condition after the URL regex and before the action. `url-rewrite` does
not use this form; it has its own `url-and-header` form.

| Condition | Where it can be used |
|---|---|
| `request-head <regex>` | Request and response rules, matching the request header text |
| `response-head <regex>` | Response rules only, matching the response header text |

A `response-head` written on a request rule makes the line an error.
Both conditions can be written together, and both must match for the rule
to run; writing the same condition twice also makes the line an error.
Condition names are case-insensitive.

The condition matches the whole header text: the first line is the
request line or status line, then one `Name: value` per line, with CRLF
line endings and a final blank line. Header names are written in
capitalized form, such as `Content-Type`. The request line holds only the
method, path, and version, such as `GET /api/list?page=1 HTTP/1.1`,
without the host; the host is in the `Host:` line right after it. A status
line looks like `HTTP/1.1 404 Not Found`.

Rules for each stage are selected at the start of the stage. Conditions
see the headers as the stage began, and rewrites within the stage do not
change what they see.

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

This line adds `X-Seen: yes` to the response only when the request
carries `X-App-Version: 2.x` and the response status is 200.

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

Use this kind when you want to send a request to another URL, redirect
the client, or reject the request outright.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

The first line quietly rewrites the URL and keeps sending; the second
answers with a 307 redirect; the third answers directly with a 1×1 GIF,
without going upstream.

### How to write it

Only the first matching line runs; later `url-rewrite` lines are not
consulted. Action names are lowercase only.

| Form | Description |
|---|---|
| `<URL regex> <replacement URL>` | The default action `header`: rewrite the URL and keep sending |
| `<URL regex> <replacement URL> header\|302\|307` | The same, with the action after the replacement URL |
| `<URL regex> <reject action>` | A reject action; no replacement URL needed |
| `<URL regex> _ <reject action>` or `<URL regex> <reject action> _` | `_` stands in for the replacement URL; same effect |
| `<URL regex> url <action> [replacement URL]` | The action follows `url` |
| `<URL regex> <header regex> url-and-header <action> [replacement URL]` | After the URL matches, the header regex must also match the request header text; both must match for it to run |

The replacement URL replaces only the matched part; the unmatched text
before and after stays, and capture groups can be referenced. `header`,
`302`, and `307` must be given a replacement URL; a missing one, or `_`,
makes the line an error. More fields than the forms above also make the
line an error, as does a second field that is neither an action name nor
followed by one.

### Actions

| Action | Result |
|---|---|
| `header` | Rewrite the request URL and keep sending, without telling the client. If the replacement result is not an http/https URL, it warns and continues with the original URL |
| `302` | Answer 302, with `Location` set to the replacement URL and an empty body |
| `307` | Answer 307; otherwise the same as `302` |
| `reject` | Answer with a 404 empty response; nothing goes upstream |
| `reject-200` | Answer with a 200 empty response |
| `reject-img`, `reject-tinygif` | Answer 200 with a 1×1 GIF, `Content-Type: image/gif` |
| `reject-dict` | Answer 200 with `{}`, `Content-Type: application/json` |
| `reject-array` | Answer 200 with `[]`, `Content-Type: application/json` |

`header`, `302`, and `307` all need a replacement URL; reject actions do
not.

After a successful `header` rewrite, Map Local selects its line again
against the new URL; `url-rewrite` itself does not run again. Rejects and
redirects answer directly and do not enter Map Local or later stages.

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

Use this kind when you only want to add, remove, or change headers. For
example, add a marker to requests, or remove server information from
responses:

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

### How to write it

```text
[http-request|http-response] <URL regex> [header conditions…] <action> …
```

The direction prefix defaults to `http-request`. The prefix and action
names are case-insensitive. All matching lines run in list order, and
later lines see the headers earlier lines changed.

### Actions

| Action | Result |
|---|---|
| `header-add <name> <value>` | Append a header. An existing header of the same name stays alongside, not overwritten |
| `header-replace <name> <value>` | Replace all values of the named header with this one. Does nothing when the header was not there to begin with |
| `header-del <name>` | Delete all values of the named header. Does nothing when it was not there to begin with |
| `header-replace-regex <name> <regex> <replacement>` | Regex-replace each value of the named header, replacing every match in the value |
| `header-text-replace <regex> <replacement>` | Regex-replace the whole header text, replacing every match; the method, path, status code, and headers can be changed |

The value in `header-add` and `header-replace` is all remaining text to
the end of the line and may contain spaces. Regex replacements can
reference capture groups. `header-replace-regex` leaves things unchanged
when the header is not found or nothing matches; when the replacement
result is not a valid header value, that value stays as it was.

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

### Boundaries

- Header names are case-insensitive.
- `Content-Length` and `Transfer-Encoding` cannot be rewritten with
  single-header actions; writing one makes the line an error. If a
  whole-head replacement changes them, they are restored to their
  original values.
- An invalid header name or value makes the line an error, and it is
  skipped.
- In a whole-head replacement, a request can change only the method and
  path, and the path must start with `/`; the target host cannot change,
  and a `Host` line naming another host keeps the original host. A
  response can change only the status code.
- If the whole-head replacement result is not a valid head, for example a
  line without a colon, or an invalid method, path, or status code, the
  whole rule does not run and the headers stay as they were.

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

Use this kind when you want to change JSON fields or fixed text in a
body. For JSON, jq is usually the first choice and reads more clearly:

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

The direction prefix is required; a missing or wrong one makes the line
an error. All matching lines run in list order, and later lines see the
body earlier lines changed. A compressed body is decoded before matching,
and after rewriting it no longer carries `Content-Encoding`. A body that
is not UTF-8 text is not rewritten and passes through as-is.

### Regex form {#正则形式}

Suits simple text replacement:

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

The full form is:

```text
http-request|http-response <URL regex> [header conditions…] <body regex> <replacement> [<body regex> <replacement> …]
```

Body regexes and replacements come in pairs, and there can be several
pairs; they run pair by pair in order, each pair seeing the previous
pair's result. Matching uses multiline mode: `^` and `$` match at each
line's start and end; `.` still does not cross lines, so write `(?s)` to
cross them. Every match in the body is replaced, and the replacement can
reference capture groups. Wrap a regex or replacement containing spaces
in double quotes. An odd number of pairs — a regex missing its
replacement — makes the line an error.

### jq form {#jq-形式}

Suits JSON:

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

The full form is:

```text
http-request-jq|http-response-jq <URL regex> [header conditions…] <jq expression>
```

The jq expression is all remaining text to the end of the line and may
contain spaces and quotes; when the whole thing is wrapped in one pair of
quotes, the quotes are removed. The body must be a single JSON value;
when it is not JSON, this is skipped and the body passes through as-is.
The output is the first value the expression gives, serialized as the new
body; with no output, such as `empty`, the body passes through as-is.

When the expression is written wrong and does not compile, the line is an
error and is skipped. When evaluation errors at runtime, the body JSON
nests 128 levels deep, or the whole stage runs past 5 seconds, the body
passes through as-is, and rewrites already made in this stage are
discarded along with it.

## <span class="concord-new-field">map-local</span> {#map-local}

Use this kind when you do not want to go upstream and want to answer
directly with local data. For example, return fixed JSON for a config
endpoint:

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Only the first matching line runs, and the request does not go upstream.

### How to write it

```text
<URL regex> [request-head <regex>] data-type=<type> data=<data> [status-code=<code>] [header=<headers>]
```

Parameters can be in any order, and parameter names are case-insensitive.
A parameter not in `name=value` form makes the line an error; an unknown
parameter name is ignored, so a spelling mistake reports nothing — check
it yourself. When the same parameter is written several times, the last
one wins.

| Parameter | Values and default |
|---|---|
| `data-type` | `text`, `json`, `base64`, `tiny-gif`, `file`, lowercase only; default `file`. Any other value makes the line an error |
| `data` | The body data; what it means depends on `data-type`. Unused with `tiny-gif` and may be omitted; otherwise defaults to empty |
| `status-code` | An integer from 200 to 999, default 200. Out of range or not a number makes the line an error |
| `header` | The response headers. Without a `Content-Type` among them, the `data-type` default is used |

### Where the data comes from

| `data-type` | What `data` means | Default `Content-Type` |
|---|---|---|
| `text` | A text body, answered as written | `text/plain; charset=utf-8` |
| `json` | A text body, answered as written; not checked for valid JSON | `application/json` |
| `base64` | A base64-encoded body, decoded before answering; a decode failure makes the line an error | `application/octet-stream` |
| `tiny-gif` | Unused; always answers a 1×1 GIF | `image/gif` |
| `file` | A file name in the resource directory (`mitm/resources/` under the home directory) | Inferred from the extension, or `application/octet-stream` if unknown |

Extension inference for `file` covers avif, css, gif, htm/html, jpeg/jpg,
js/mjs, json, pdf, png, svg, wasm, webp, xml, and txt. When the file does
not exist or is outside the resource directory, the line is skipped.

### Custom response headers

`header` has two forms:

- with a `:` in it, it is read as header text, several headers separated
  by `|`, as in `header="Name: value|Name2: value2"`;
- without a `:`, it is base64-decoded, and after decoding several headers
  are separated by newlines, as in `header=<base64>`.

The same header name can be written several times, and all are answered.
An entry without a colon, or with an invalid name or value, makes the
line an error.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

Use this kind when you want to swap out the request body but still send
the request upstream:

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

The parameters are the same as [`map-local`](#map-local), but without
`status-code`; writing one makes the line an error. Only the first
matching line runs; its data is sent upstream as the request body,
including for requests that originally had no body.

- `header` is overlaid onto the request headers: same-name request
  headers are removed first, then these are added; without a
  `Content-Type`, the `data-type` default is added the same way.
  `Content-Encoding`, `Transfer-Encoding`, and `Trailer` are removed,
  and the length is recomputed for the new body.
- With `data-type=file`, when the file cannot be read at request time,
  this line is skipped and the original request body is sent.
- Subsequent request body rewrites and request scripts see the replaced
  body.
