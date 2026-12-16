# <span class="concord-new-title">[Rewrite]</span> legacy lines <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-legacy}

The order of a legacy line is URL regex, action, values, with fields
separated by spaces or tabs:

```text
<URL regex> [-|_] <action> <values…>
```

- Content in double quotes is one field; `\"` in it is a literal quote.
- Single quotes at the start of a field or after `=` enclose content;
  elsewhere a single quote is an ordinary character.
- The `-` or `_` between the regex and the action is an optional
  separator.
- Action names are case-insensitive.

## Reject actions

Reject actions take no values; a match is answered at once and nothing is
sent upstream:

| Action | Answer |
|---|---|
| `reject`, `reject-drop`, `reject-no-drop` | The request is refused |
| `reject-200` | 200 with an empty body |
| `reject-img`, `reject-tinygif` | A 1×1 GIF |
| `reject-dict` | `{}` |
| `reject-array` | `[]` |
| `reject-video` | 200 with an empty `video/mp4` body |

## Rewriting the URL

| Form | Meaning |
|---|---|
| `<regex> 302 <target>`, `<regex> 307 <target>` | Redirect to the target with that status code |
| `<regex> header <target>` | Rewrite the request URL and send it on |
| `<regex> <target> 302\|307\|header` | The action after the target; same meaning |
| `<regex> <target>` | Target only, with the same effect as `header` |
| `<regex> url …` | The form and effect of the `url` form in [Rewrite lines](../../rewrite.md#url-rewrite) |

## Header actions

The header actions are `header-add`, `header-del`, `header-replace`, and
`header-replace-regex`. They may carry a `request-`/`response-` prefix;
without one they act on request headers. One line can hold several
groups:

| Action | Each group | Meaning |
|---|---|---|
| `header-add` | `<name> <value>` | Add a header |
| `header-replace` | `<name> <value>` | Replace the header value |
| `header-del` | `<name>` | Delete the header |
| `header-replace-regex` | `<name> <regex> <replacement>` | Regex-replace within the header value |

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
^https://api\.example\.com/ response-header-del Server
```

## Body actions

Body actions may carry a `request-`/`response-` prefix; without one they
act on the request body:

| Action | Form | Meaning |
|---|---|---|
| `body-replace-regex` | `<regex> <replacement> …` | In pairs; several pairs allowed |
| `body-json-jq` | `<jq expression>` | The expression is the remaining text to the end of the line; a matching pair of quotes around it is not part of the expression |
| `body-json-add` | `<key-path> <value> …` | In pairs; writes even if the path is absent |
| `body-json-replace` | `<key-path> <value> …` | In pairs; does not write if the path is absent or `null` |
| `body-json-del` | `<key-path> …` | Deletes these paths |

Key paths are dot-separated, `[n]` is an array item, and a `$` prefix
is allowed, as in `data.ads[0]` or `$.data.ads`. A value is a JSON value
(a number, boolean, `null`, object, array, or quoted string); non-JSON
text is a string value. In a string, `\x20` stands for a space.

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
^https://api\.example\.com/ response-body-json-replace data.vip true
```

## Mocking a body

`mock-request-body` sends the data upstream as the request body;
`mock-response-body` answers with the data directly. `key=value`
parameters follow the action:

| Parameter | Values | Default |
|---|---|---|
| `data-type` | Body content type | `text` |
| `data` | The body data | Empty |
| `data-path` | A file path | None |
| `mock-data-is-base64` | `true` | No |
| `status-code` | 200–599 | 200 |

- `data-type` is the body's content type, case-insensitive.
- When `data-path` is given, the body is that file's contents.
- With `mock-data-is-base64=true`, `data` (or the file contents) is the
  base64-encoded body; any other value corresponds to no.
- `status-code` applies to `mock-response-body`.

Parameter names are case-insensitive; a repeated parameter takes the last
value.

The allowed `data-type` values are `json`, `text`, `text/event-stream`,
`css`, `html`, `javascript`, `plain`, `png`, `gif`, `jpeg`, `tiff`,
`svg`, `mp4`, and `form-data`.

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```
