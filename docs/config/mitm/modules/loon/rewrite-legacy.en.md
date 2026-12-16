# <span class="concord-new-title">Rewrite (legacy syntax)</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-legacy}

The order of a legacy line is URL regex, action, values, with fields
separated by spaces or tabs:

```text
<URL regex> [-|_] <action> <values…>
```

Content in double quotes is one field; `\"` in it is a literal
quote. Single quotes at the start of a field or after `=` enclose
content; elsewhere a single quote is an ordinary character.

The `-` or `_` between the regex and the action is an optional
separator. Action names are case-insensitive.

## <span class="concord-new-field">Reject actions</span>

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

### <span class="concord-new-title">Reject request (reject)</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

`reject` takes no values. When the URL matches the regex the
request is refused, nothing is sent upstream, and there is no HTTP
response body.

### <span class="concord-new-title">Reject request (reject-drop)</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

`reject-drop` takes no values and answers as `reject`: the request
is refused and nothing is sent upstream.

### <span class="concord-new-title">Reject request (reject-no-drop)</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

`reject-no-drop` takes no values and answers as `reject`: the
request is refused and nothing is sent upstream.

### <span class="concord-new-title">Respond with an empty 200 (reject-200)</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

`reject-200` takes no values. A match is answered with 200 and an
empty body; nothing is sent upstream.

### <span class="concord-new-title">Respond with a 1×1 GIF (reject-img)</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

`reject-img` takes no values. A match is answered with a 1×1 GIF;
nothing is sent upstream.

### <span class="concord-new-title">Respond with a 1×1 GIF (reject-tinygif)</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

`reject-tinygif` takes no values and answers as `reject-img`: a
1×1 GIF, with nothing sent upstream.

### <span class="concord-new-title">Respond with an empty object (reject-dict)</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

`reject-dict` takes no values. A match is answered with `{}`;
nothing is sent upstream.

### <span class="concord-new-title">Respond with an empty array (reject-array)</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

`reject-array` takes no values. A match is answered with `[]`;
nothing is sent upstream.

### <span class="concord-new-title">Respond with an empty video (reject-video)</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

`reject-video` takes no values. A match is answered with 200, an
empty body, and content type `video/mp4`; nothing is sent upstream.

## <span class="concord-new-field">Rewriting the URL</span>

`302` and `307` redirect to the target with that status code,
`header` rewrites the request URL and sends it on, and `url` has the
form and effect of the `url` form in
[Rewrite lines](../../rewrite.md#url-rewrite). The action can also
follow the target, as in `<regex> <target> 302`, with the same
meaning; the line remains regex, target, action in three fields. A
target written alone, with no action, has the same effect as
`header`.

`$1` and the like in the target string are the URL regex's capture
groups.

### <span class="concord-new-title">Redirect (302)</span> {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
```

The redirect target follows `302`. A match is answered with 302 and
`Location` is the target string, capture groups expanded in it; the
request is not sent upstream under the original URL. With the action
after the target the line is `<regex> <target> 302`, with the same
meaning.

### <span class="concord-new-title">Redirect (307)</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

The redirect target follows `307`, with the meaning of `302` and
status code 307. With the action after the target the line is
`<regex> <target> 307`.

### <span class="concord-new-title">Rewrite request URL (header)</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
```

The rewritten request URL follows `header`. On a match the request
URL becomes the target string, capture groups expanded in it, and
the request is sent on under the new URL. Writing the target alone,
without an action, has the same effect; with the action after the
target the line is `<regex> <target> header`.

### <span class="concord-new-title">URL rewrite form (url)</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

An action and a replacement URL follow `url`, in the form and with
the effect of the `url` form in [Rewrite lines](../../rewrite.md#url-rewrite);
the whole line is read in that form.

## <span class="concord-new-field">Header actions</span>

The header actions are `header-add`, `header-del`, `header-replace`, and
`header-replace-regex`. They may carry a `request-`/`response-` prefix;
without one they act on request headers. One line can hold several
groups, each acting on the same message head in written order:

| Action | Each group | Meaning |
|---|---|---|
| `header-add` | `<name> <value>` | Add a header |
| `header-replace` | `<name> <value>` | Replace the header value |
| `header-del` | `<name>` | Delete the header |
| `header-replace-regex` | `<name> <regex> <replacement>` | Regex-replace within the header value |

### <span class="concord-new-title">Add headers (header-add)</span> {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

Each `header-add` group is `<name> <value>` and one line can hold
several groups. On a match these headers are added to the message
head; a `request-` prefix acts on request headers, `response-` on
response headers, and no prefix on request headers. When a header of
the same name already exists, the new value stands alongside the old.

### <span class="concord-new-title">Replace header values (header-replace)</span> {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

Each `header-replace` group is `<name> <value>` and one line can
hold several groups. On a match the value of the named header is
replaced with the given value. The prefix decides between request
and response headers; no prefix means request headers.

### <span class="concord-new-title">Delete headers (header-del)</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

Each `header-del` group is one `<name>` and one line can hold
several names. On a match these headers are deleted. The prefix
decides between request and response headers; no prefix means
request headers.

### <span class="concord-new-title">Regex-replace header values (header-replace-regex)</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

Each `header-replace-regex` group is `<name> <regex> <replacement>`
and one line can hold several groups. On a match the named header's
value is regex-replaced, `$1` and the like in the replacement being
that regex's capture groups. The prefix decides between request and
response headers; no prefix means request headers.

## <span class="concord-new-field">Body actions</span>

Body actions may carry a `request-`/`response-` prefix; without one they
act on the request body. Several pairs or paths on one line act on the
same body in written order:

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

### <span class="concord-new-title">Regex-replace body (body-replace-regex)</span> {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

`body-replace-regex` is written in `<regex> <replacement>` pairs,
several pairs allowed. On a match each pair regex-replaces within
the body in turn, `$1` and the like in a replacement being that
pair's capture groups. The prefix decides between the request and
response body; no prefix means the request body.

### <span class="concord-new-title">Transform JSON body with jq (body-json-jq)</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

A jq expression follows `body-json-jq`, taking the remaining text
from after the action to the end of the line, spaces included; a
matching pair of single or double quotes around it is not part of the
expression. On a match the expression transforms the JSON body. The
prefix decides between the request and response body; no prefix
means the request body.

### <span class="concord-new-title">Write JSON key paths (body-json-add)</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

`body-json-add` is written in `<key-path> <value>` pairs, several
pairs allowed. On a match the values are written at the key paths,
even where a path is absent, and an existing value is overwritten by
the new one. A value is a JSON value; non-JSON text is a string
value. The prefix decides between the request and response body.

### <span class="concord-new-title">Replace existing JSON key paths (body-json-replace)</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

`body-json-replace` is written in `<key-path> <value>` pairs,
several pairs allowed. On a match the values are written at the key
paths; where a path is absent or its current value is `null`, that
pair does not write and the rest proceed as usual. A value is a JSON
value; non-JSON text is a string value. The prefix decides between
the request and response body.

### <span class="concord-new-title">Delete JSON key paths (body-json-del)</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

`body-json-del` takes one or more key paths. On a match these paths
are deleted. The prefix decides between the request and response
body; no prefix means the request body.

## <span class="concord-new-field">Mocking a body</span>

`mock-request-body` sends the data upstream as the request body;
`mock-response-body` answers with the data directly. `key=value`
parameters follow the action; parameter names are case-insensitive
and a repeated parameter takes the last value:

| Parameter | Values | Default |
|---|---|---|
| `data-type` | Body content type | `text` |
| `data` | The body data | Empty |
| `data-path` | A file path | None |
| `mock-data-is-base64` | `true` | No |
| `status-code` | 200–599 | 200 |

### <span class="concord-new-title">Mock request body (mock-request-body)</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`key=value` parameters follow `mock-request-body`. On a match the
body given by the parameters is sent upstream as the request body,
its content type decided by `data-type`. `status-code` takes no
part in a request mock.

### <span class="concord-new-title">Mock response body (mock-response-body)</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`key=value` parameters follow `mock-response-body`. On a match the
body given by the parameters is the answer directly and nothing is
sent upstream; the status code is decided by `status-code` and the
content type by `data-type`.

### <span class="concord-new-title">Body content type (data-type)</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` is the body's content type, case-insensitive, defaulting
to `text`. The allowed values are `json`, `text`,
`text/event-stream`, `css`, `html`, `javascript`, `plain`, `png`,
`gif`, `jpeg`, `tiff`, `svg`, `mp4`, and `form-data`, each
corresponding to a `Content-Type`, such as `json` to
`application/json` and `text` and `plain` to
`text/plain; charset=utf-8`.

### <span class="concord-new-title">Body data (data)</span> {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
```

`data` is the body data, empty by default. Data containing spaces
is written with the whole field in double quotes, as in
`data="hello world"`. When `data-path` is given the body is the
file's contents and `data` takes no part.

### <span class="concord-new-title">Body file path (data-path)</span> {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

`data-path` is a file path, with none by default. When given, the
body is that file's contents, ahead of `data`. Written together with
`mock-data-is-base64=true`, the file contents are the
base64-encoded body.

### <span class="concord-new-title">Data is base64-encoded (mock-data-is-base64)</span> {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

With `mock-data-is-base64` set to `true`, `data` (or the
`data-path` file contents) is the base64-encoded body and the
decoded form is the actual body; any other value corresponds to no.
Omitted, it is no.

### <span class="concord-new-title">Response status code (status-code)</span> {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` is the answer status code of `mock-response-body`,
200–599, defaulting to 200. In `mock-request-body` the parameter
takes no part.
