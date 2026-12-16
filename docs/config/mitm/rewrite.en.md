---
description: "Concord MITM rewrite lines: url-rewrite, header-rewrite, body-rewrite, map-local and request-body-mock syntax."
---

# <span class="concord-new-title">Rewrite lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

Fields within a line are separated by spaces; a fragment in double quotes is one field. URL patterns and all regexes are regular expressions.

A request passes in order through request header rewrite, URL rewrite and Map Local, request body mock, request body rewrite, and request scripts.
A response passes in order through response header rewrite, response body rewrite, and response scripts.

`header-rewrite`, `body-rewrite`, `map-local`, and HTTP scripts can carry a header condition after the URL:
`request-head <regex>`; response rules can also carry `response-head <regex>`.
The condition matches the whole header text: the request line or status line first, then one `Name: value` per line, with CRLF line endings.
Rules for each stage are selected at the start of the stage; rewrites within a stage do not change what the conditions see.

## <span class="concord-new-field">url-rewrite</span>

```text
<URL regex> <replacement URL> [header|302|307]
<URL regex> [replacement URL] <reject action>
<URL regex> <reject action> _
<URL regex> url <action> [replacement URL]
<URL regex> <header regex> url-and-header <action> [replacement URL]
```

`header`, `302`, and `307` require a replacement URL. Reject actions do not need a replacement URL;
writing `_` as a placeholder also works. The replacement URL can reference capture groups: `$1`, `${name}`, `$&` (the whole match),
`$$` (a literal `$`).

- ***`header`*** the default action; rewrites the request URL and continues sending
- ***`302`***, ***`307`*** redirect to the replacement URL with that status code
- ***`reject`*** reject the request
- ***`reject-200`*** answer with a 200 empty response
- ***`reject-img`*** (or `reject-tinygif`) answer with a 1×1 GIF
- ***`reject-dict`*** answer `{}`
- ***`reject-array`*** answer `[]`
- ***`url-and-header`*** after the URL matches, match the request headers with the header regex; execute only if both match

## <span class="concord-new-field">header-rewrite</span>

```text
[http-request|http-response] <URL regex> [request-head <regex>] [response-head <regex>] <action> …
```

The default is `http-request`. Actions:

- ***`header-add <name> <value>`*** add a header
- ***`header-replace <name> <value>`*** replace a header value
- ***`header-del <name>`*** delete a header
- ***`header-replace-regex <name> <regex> <replacement>`*** regex-replace a header value
- ***`header-text-replace <regex> <replacement>`*** regex-replace the whole header text;
  the method, path, status, and headers can be changed. The request target host, `Content-Length`, and `Transfer-Encoding`
  cannot be changed. If the replacement result is not a valid header, the original is kept

`Content-Length` and `Transfer-Encoding` cannot be rewritten with single-header actions.
The values of `header-add` and `header-replace` take all remaining text to the end of the line and may contain spaces.
Action names and `http-request`/`http-response` are case-insensitive.

## <span class="concord-new-field">body-rewrite</span>

```text
http-request|http-response <URL regex> [header conditions…] <body regex> <replacement> [<body regex> <replacement> …]
http-request-jq|http-response-jq <URL regex> [header conditions…] <jq expression>
```

The regex form matches multiline, giving patterns and replacements in pairs. The jq form transforms a JSON body with a jq expression.
If the expression times out (5 seconds) or the output nests 128 levels deep, the body passes through as-is.

## <span class="concord-new-field">map-local and request-body-mock</span> {#map-local}

```text
<URL regex> [request-head <regex>] data-type=<type> data=<data> [status-code=<code>] [header=<headers>]
```

Allowed `data-type` values: `text/json/base64/tiny-gif/file`:

- ***`text`*** text body; default `Content-Type` is `text/plain; charset=utf-8`
- ***`json`*** text body; default `Content-Type` is `application/json`
- ***`base64`*** base64-encoded body; default `Content-Type` is `application/octet-stream`
- ***`tiny-gif`*** 1×1 GIF; `data` is unused; default `Content-Type` is `image/gif`
- ***`file`*** the default; a file name in the resource directory. `Content-Type` is inferred from the extension,
  or `application/octet-stream` if unknown

Without `data-type`, the data is read as `file`. `status-code` defaults to 200; allowed values are 200–999.
`header` gives the response headers: if it contains `:`, multiple `Name: value` entries are separated by `|`;
otherwise it is base64-decoded and separated by newlines.
If the headers give no `Content-Type`, the default above is used.

`request-body-mock` takes the same parameters, but without `status-code`.
The first matching line sends its data upstream as the request body, including for requests that originally had no body.
`header` is overlaid onto the request headers. Subsequent request body rewrites and request scripts see the replaced body.
