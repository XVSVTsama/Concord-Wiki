# <span class="concord-new-title">Rewrites</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

A rewrite changes a request or response whose URL matches.
Two line forms:

```text
<URL regex> url <type> …
<URL regex> <request-header regex> url-and-header <type> …
```

`url-and-header` additionally requires the request headers to match
the second regex; the header regex may contain spaces, the URL regex
does not. Types are case-insensitive.

The lines below reject, redirect, change a response body, change a
response body with jq, and answer directly with a local file, in
that order:

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

| Type | Parameters |
|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | None |
| `302`, `307` | One target |
| `request-header`, `response-header` | `<regex> <type> <replacement>` |
| `request-body`, `response-body` | `<regex> <type> <replacement>` |
| `jsonjq-request-body`, `jsonjq-response-body` | jq expression |
| `echo-response` | `<Content-Type>[\r\n<name>: <value>…] echo-response <file>` |

- The five `reject` kinds answer with a rejection, in five shapes.
- `302` and `307` redirect to the target, which contains no spaces.
- `request-header` and `response-header` regex-replace in the
  request / response header text; `request-body` and
  `response-body` regex-replace in the request / response body.
- `jsonjq-request-body` and `jsonjq-response-body` run jq on the
  request / response body; the expression is required and may be
  quoted.
- `echo-response` answers directly with that file as the body,
  status 200.

In the line form of the four `request-header`-style types, the
type appears again between the regex and the replacement; both
the regex and the replacement may contain spaces. In the
`echo-response` line form, the type appears again between the
response headers and the file; the first header segment is the
Content-Type, and each following segment, separated by a literal
`\r\n`, is `<name>: <value>`.

## Script rewrites {#rewrite-script}

The first field of the parameter is the script path; the script
name is the file-name part of the path.

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

| Type | Phase | Waits for the full body |
|---|---|---|
| `script-request-header` | Request | No |
| `script-request-body` | Request | Yes |
| `script-response-header` | Response | No |
| `script-response-body` | Response | Yes |
| `script-echo-response` | Request | No |
| `script-analyze-echo-response` | Request | Yes |

The two `echo` kinds run in the request phase, and the script
produces the response.
