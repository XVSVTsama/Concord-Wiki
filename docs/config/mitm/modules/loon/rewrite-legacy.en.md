# <span class="concord-new-title">Rewrite (legacy syntax)</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-legacy}

The order of a legacy line is URL regex, action, values, with fields
separated by spaces or tabs:

```text
<URL regex> [-|_] <action> <values…>
```

### <span class="concord-new-title">"hello world"</span> {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

Content in double quotes is one field; `\"` in it is a literal quote.

### <span class="concord-new-title">'hello world'</span> {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

Single quotes at the start of a field or after `=` enclose content;
single quotes elsewhere are ordinary characters.

### <span class="concord-new-title">- / _</span> {#separator}

```text
^https://api\.example\.com/ - reject
^https://api\.example\.com/ _ REJECT
```

The `-` or `_` between the regex and the action is an optional
separator. Action names are case-insensitive.

## <span class="concord-new-field">Reject actions</span>

Reject actions take no values; a match is answered at once and nothing is
sent upstream.

### <span class="concord-new-title">reject</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

`reject` takes no values. When the URL matches the regex the
request is refused, nothing is sent upstream, and there is no HTTP
response body.

### <span class="concord-new-title">reject-drop</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

`reject-drop` takes no values and answers as `reject`: the request
is refused and nothing is sent upstream.

### <span class="concord-new-title">reject-no-drop</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

`reject-no-drop` takes no values and answers as `reject`: the
request is refused and nothing is sent upstream.

### <span class="concord-new-title">reject-200</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

`reject-200` takes no values. A match is answered with 200 and an
empty body; nothing is sent upstream.

### <span class="concord-new-title">reject-img</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

`reject-img` takes no values. A match is answered with a 1×1 GIF;
nothing is sent upstream.

### <span class="concord-new-title">reject-tinygif</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

`reject-tinygif` takes no values and answers as `reject-img`: a
1×1 GIF, with nothing sent upstream.

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

`reject-dict` takes no values. A match is answered with `{}`;
nothing is sent upstream.

### <span class="concord-new-title">reject-array</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

`reject-array` takes no values. A match is answered with `[]`;
nothing is sent upstream.

### <span class="concord-new-title">reject-video</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

`reject-video` takes no values. A match is answered with 200, an
empty body, and content type `video/mp4`; nothing is sent upstream.

## <span class="concord-new-field">Rewriting the URL</span>

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1 302</span> {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

The action after the target has the same meaning; the line is still
regex, target, and action. `$1` and the like in the target string are
the URL regex's capture groups.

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

The redirect target follows `302`. A match is answered with 302 and
`Location` is the target string, capture groups expanded in it. The
request is not sent upstream under the original URL.

#### <span class="concord-new-title">Action after the target</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

With the action after the target the line is `<regex> <target> 302`,
with the same meaning.

### <span class="concord-new-title">307</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

The redirect target follows `307`, with the meaning of `302` and
status code 307. With the action after the target the line is
`<regex> <target> 307`.

### <span class="concord-new-title">header</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
```

The rewritten request URL follows `header`. On a match the request URL
becomes the target string, capture groups expanded in it, and the
request is sent on under the new URL.

#### <span class="concord-new-title">Action after the target</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
```

Writing the target alone, without an action, has the same effect. With
the action after the target the line is `<regex> <target> header`.

### <span class="concord-new-title">url</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

An action and a replacement URL follow `url`.

#### <span class="concord-new-title">url form</span>

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

The form and effect are those of the `url` form in
[Rewrite lines](../../rewrite.md#url-rewrite). The whole line is read in
that form.

## <span class="concord-new-field">Header actions</span>

One line can hold several groups of a header action, each acting on the
same message head in written order.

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

Each `header-add` group is `<name> <value>` and one line can hold
several groups. On a match these headers are added to the message head.
A `request-` prefix acts on request headers, `response-` on response
headers, and no prefix on request headers.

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

Each `header-replace` group is `<name> <value>` and one line can hold
several groups. On a match the value of the named header is replaced
with the given value.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-header-replace Server concord
^https://api\.example\.com/ response-header-replace Server concord
^https://api\.example\.com/ header-replace Server concord
```

The prefix decides between request and response headers. No prefix means
request headers.

### <span class="concord-new-title">header-del</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

Each `header-del` group is one `<name>` and one line can hold several
names. On a match these headers are deleted.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-header-del Server
^https://api\.example\.com/ response-header-del Server
^https://api\.example\.com/ header-del Server
```

The prefix decides between request and response headers. No prefix means
request headers.

### <span class="concord-new-title">header-replace-regex</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

Each `header-replace-regex` group is `<name> <regex> <replacement>` and
one line can hold several groups. On a match the named header's value is
regex-replaced, `$1` and the like in the replacement being that regex's
capture groups.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-header-replace-regex Server nginx concord
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
^https://api\.example\.com/ header-replace-regex Server nginx concord
```

The prefix decides between request and response headers. No prefix means
request headers.

## <span class="concord-new-field">Body actions</span>

Several pairs or paths of a body action on one line act on the same body
in written order.

### <span class="concord-new-title">request-</span> {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

An action with the `request-` prefix acts on the request body.

### <span class="concord-new-title">response-</span> {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

An action with the `response-` prefix acts on the response body.

### <span class="concord-new-title">No prefix</span> {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

An action without a prefix acts on the request body.

### <span class="concord-new-title">data.ads[0]</span> {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
```

A key path is written dotted, `[n]` is an array item, and a `$` prefix
is allowed, as in `data.ads[0]` and `$.data.ads`.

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

`body-replace-regex` is written in `<regex> <replacement>` pairs,
several pairs allowed. On a match each pair regex-replaces within the
body in turn, `$1` and the like in a replacement being that pair's
capture groups.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ body-replace-regex "ad":true "ad":false
```

The prefix decides between the request and response body. No prefix
means the request body.

### <span class="concord-new-title">body-json-jq</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

A jq expression follows `body-json-jq`, taking the remaining text from
after the action to the end of the line, spaces included. A matching
pair of single or double quotes around it is not part of the expression.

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

The prefix decides between the request and response body. No prefix
means the request body.

### <span class="concord-new-title">body-json-add</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

`body-json-add` is written in `<key-path> <value>` pairs, several pairs
allowed. On a match the values are written at the key paths, even where
a path is absent, and an existing value is overwritten by the new one.

#### <span class="concord-new-title">Value</span>

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

A value is a JSON value. Non-JSON text is a string value.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ body-json-add data.vip true
```

The prefix decides between the request and response body.

### <span class="concord-new-title">body-json-replace</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

`body-json-replace` is written in `<key-path> <value>` pairs, several
pairs allowed. On a match the values are written at the key paths. Where
a path is absent or its current value is `null`, that pair does not
write and the rest proceed as usual.

#### <span class="concord-new-title">Value</span>

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

A value is a JSON value. Non-JSON text is a string value.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-replace data.vip true
^https://api\.example\.com/ response-body-json-replace data.vip true
^https://api\.example\.com/ body-json-replace data.vip true
```

The prefix decides between the request and response body.

### <span class="concord-new-title">body-json-del</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

`body-json-del` takes one or more key paths. On a match these paths are
deleted.

#### <span class="concord-new-title">Prefix</span>

```text
^https://api\.example\.com/ request-body-json-del data.ads
^https://api\.example\.com/ response-body-json-del data.ads
^https://api\.example\.com/ body-json-del data.ads
```

The prefix decides between the request and response body. No prefix
means the request body.

## <span class="concord-new-field">Mocking a body</span>

`mock-request-body` sends the data upstream as the request body;
`mock-response-body` answers with the data directly. `key=value`
parameters follow the action; parameter names are case-insensitive
and a repeated parameter takes the last value.

### <span class="concord-new-title">mock-request-body</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`key=value` parameters follow `mock-request-body`. On a match the body
given by the parameters is sent upstream as the request body, its
content type decided by `data-type`.

#### <span class="concord-new-title">status-code</span>

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`status-code` takes no part in a request mock.

### <span class="concord-new-title">mock-response-body</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`key=value` parameters follow `mock-response-body`. On a match the
body given by the parameters is the answer directly and nothing is
sent upstream; the status code is decided by `status-code` and the
content type by `data-type`.

### <span class="concord-new-title">data-type</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` is the body's content type, case-insensitive, defaulting to
`text`.

#### <span class="concord-new-title">Allowed values</span>

Allowed values:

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

Data containing spaces is written with the whole field in double quotes,
as in `data="hello world"`.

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
