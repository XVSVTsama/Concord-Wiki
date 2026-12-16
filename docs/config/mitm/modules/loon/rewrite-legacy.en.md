# <span class="concord-new-title">Rewrite (legacy syntax)</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-legacy}

```text
<URL regex> [-|_] <action> <values…>
```

### <span class="concord-new-title">"hello world"</span> {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

### <span class="concord-new-title">'hello world'</span> {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

### <span class="concord-new-title">- / _</span> {#separator}

```text
^https://api\.example\.com/ - reject
^https://api\.example\.com/ _ REJECT
```

Action names are case-insensitive.

## <span class="concord-new-field">Reject actions</span>

A match is answered at once and nothing is sent upstream.

### <span class="concord-new-title">reject</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

When the URL matches the regex the request is refused, nothing is sent upstream, and there is no HTTP response body.

### <span class="concord-new-title">reject-drop</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

Answers as `reject`: the request is refused and nothing is sent upstream.

### <span class="concord-new-title">reject-no-drop</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

Answers as `reject`: the request is refused and nothing is sent upstream.

### <span class="concord-new-title">reject-200</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

A match is answered with 200 and an empty body; nothing is sent upstream.

### <span class="concord-new-title">reject-img</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

A match is answered with a 1×1 GIF; nothing is sent upstream.

### <span class="concord-new-title">reject-tinygif</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

Answers as `reject-img`: a 1×1 GIF, with nothing sent upstream.

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

A match is answered with `{}`; nothing is sent upstream.

### <span class="concord-new-title">reject-array</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

A match is answered with `[]`; nothing is sent upstream.

### <span class="concord-new-title">reject-video</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

A match is answered with 200, an empty body, and content type `video/mp4`; nothing is sent upstream.

## <span class="concord-new-field">Rewriting the URL</span>

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1 302</span> {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

`$1` and the like in the target string are the URL regex's capture groups.

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1</span> {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

Target only, with the same effect as `header`. `$1` and the like in the
target string are the URL regex's capture groups.

### <span class="concord-new-title">302</span> {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
```

A match is answered with 302 and `Location` is the target string, capture groups expanded in it. The request is not sent upstream under the original URL.

#### <span class="concord-new-title">Action after the target</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

### <span class="concord-new-title">307</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

The meaning is as `302`, with status code 307.

### <span class="concord-new-title">header</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
```

On a match the request URL becomes the target string, capture groups expanded in it, and the request is sent on under the new URL.

#### <span class="concord-new-title">Action after the target</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
```

Writing the target alone, without an action, has the same effect.

### <span class="concord-new-title">url</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

#### <span class="concord-new-title">url form</span>

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

The form and effect are those of the `url` form in [Rewrite lines](../../url-rewrite.md#url-rewrite).

## <span class="concord-new-field">Header actions</span>

Each group acts on the same message head in written order.

### <span class="concord-new-title">request-</span> {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

An action with the `request-` prefix acts on request headers.

### <span class="concord-new-title">response-</span> {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

An action with the `response-` prefix acts on response headers.

### <span class="concord-new-title">No prefix</span> {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

An action without a prefix acts on request headers.

### <span class="concord-new-title">header-add</span> {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

On a match these headers are added to the message head.

#### <span class="concord-new-title">Same-name header</span>

```text
^https://api\.example\.com/ header-add X-Env prod
```

When a header of the same name already exists, the new value stands
alongside the old.

### <span class="concord-new-title">header-replace</span> {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

On a match the value of the named header is replaced with the given value.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-header-replace Server concord
^https://api\.example\.com/ response-header-replace Server concord
^https://api\.example\.com/ header-replace Server concord
```

### <span class="concord-new-title">header-del</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

On a match these headers are deleted.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-header-del Server
^https://api\.example\.com/ response-header-del Server
^https://api\.example\.com/ header-del Server
```

### <span class="concord-new-title">header-replace-regex</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

On a match the named header's value is regex-replaced, `$1` and the like in the replacement being that regex's capture groups.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-header-replace-regex Server nginx concord
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
^https://api\.example\.com/ header-replace-regex Server nginx concord
```

## <span class="concord-new-field">Body actions</span>

Several pairs or paths of a body action on one line act on the same body
in written order.

### <span class="concord-new-title">request-</span> {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

### <span class="concord-new-title">response-</span> {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

### <span class="concord-new-title">No prefix</span> {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

### <span class="concord-new-title">data.ads[0]</span> {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
```

#### <span class="concord-new-title">Value</span>

```text
^https://api\.example\.com/ response-body-json-add data.level 3
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
```

A value is a JSON value:

- number
- boolean
- `null`
- object
- array
- quoted string

Non-JSON text is a string value.

#### <span class="concord-new-title">\x20</span>

```text
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

`\x20` in a string stands for a space.

### <span class="concord-new-title">body-replace-regex</span> {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

On a match each pair regex-replaces within the body in turn, `$1` and the like in a replacement being that pair's capture groups.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ body-replace-regex "ad":true "ad":false
```

### <span class="concord-new-title">body-json-jq</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

#### <span class="concord-new-title">On a match</span>

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

On a match the expression transforms the JSON body.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-jq del(.data.ads)
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
^https://api\.example\.com/ body-json-jq del(.data.ads)
```

### <span class="concord-new-title">body-json-add</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

On a match the values are written at the key paths, even where a path is absent, and an existing value is overwritten by the new one.

#### <span class="concord-new-title">Value</span>

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ body-json-add data.vip true
```

### <span class="concord-new-title">body-json-replace</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

On a match the values are written at the key paths. Where a path is absent or its current value is `null`, that pair does not write and the rest proceed as usual.

#### <span class="concord-new-title">Value</span>

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-replace data.vip true
^https://api\.example\.com/ response-body-json-replace data.vip true
^https://api\.example\.com/ body-json-replace data.vip true
```

### <span class="concord-new-title">body-json-del</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

On a match these paths are deleted.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-del data.ads
^https://api\.example\.com/ response-body-json-del data.ads
^https://api\.example\.com/ body-json-del data.ads
```

## <span class="concord-new-field">Mocking a body</span>

`mock-request-body` sends the data upstream as the request body; `mock-response-body` answers with the data directly. Parameter names are case-insensitive and a repeated parameter takes the last value.

### <span class="concord-new-title">mock-request-body</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

On a match the body given by the parameters is sent upstream as the request body, its content type decided by `data-type`.

#### <span class="concord-new-title">status-code</span>

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`status-code` takes no part in a request mock.

### <span class="concord-new-title">mock-response-body</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

On a match the body given by the parameters is the answer directly and nothing is sent upstream; the status code is decided by `status-code` and the content type by `data-type`.

### <span class="concord-new-title">data-type</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` is the body's content type, case-insensitive, defaulting to
`text`.

#### <span class="concord-new-title">Allowed values</span>

- `json`
- `text`
- `text/event-stream`
- `css`
- `html`
- `javascript`
- `plain`
- `png`
- `gif`
- `jpeg`
- `tiff`
- `svg`
- `mp4`
- `form-data`

Each corresponds to a `Content-Type`, such as `json` to
`application/json` and `text` and `plain` to
`text/plain; charset=utf-8`.

### <span class="concord-new-title">data</span> {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
```

`data` is the body data, empty by default.

#### <span class="concord-new-title">With spaces</span>

```text
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

#### <span class="concord-new-title">data-path</span>

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

When `data-path` is given the body is the file's contents and `data`
takes no part.

### <span class="concord-new-title">data-path</span> {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

`data-path` is a file path, with none by default. When given, the body
is that file's contents, ahead of `data`.

#### <span class="concord-new-title">mock-data-is-base64=true</span>

```text
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

Written together with `mock-data-is-base64=true`, the file contents are
the base64-encoded body.

### <span class="concord-new-title">mock-data-is-base64</span> {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

With `mock-data-is-base64` set to `true`, `data` (or the
`data-path` file contents) is the base64-encoded body and the
decoded form is the actual body; any other value corresponds to no.
Omitted, it is no.

### <span class="concord-new-title">status-code</span> {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` is the answer status code of `mock-response-body`,
200–599, defaulting to 200. In `mock-request-body` the parameter
takes no part.
