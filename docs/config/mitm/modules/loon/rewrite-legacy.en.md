# Rewrite (legacy syntax) {#rewrite-legacy}

```text
<URL 正则> [-|_] <动作> <值…>
```

Legacy `[Rewrite]` lines start with a URL regex, optionally followed by a separator and actions. They can act on plaintext HTTP as well as already-decrypted HTTPS, and rewrite the request or answer directly before rule matching: URL-rewriting actions continue the request with the new address, while redirect and reject actions end the request directly without contacting upstream.

## "hello world" {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

Double quotes wrap a value containing whitespace into a single whole, and the quotes themselves do not enter the value; inside double quotes, `\"` represents a literal double quote.

## 'hello world' {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

Single quotes act as wrappers only at the start of a field or after `=`, likewise joining a value containing whitespace into one argument.

## - {#separator}

```text
^https://api\.example\.com/ - reject
```

When `-` is written between the regex and the action, it acts only as a separator and is not passed to the action; there must still be a real action after it.

## _ {#separator-underscore}

```text
^https://api\.example\.com/ _ REJECT
```

`_` is a separator just like `-`. Action names are case-insensitive, for example `REJECT` and `reject` are equivalent; once a reject action matches, it answers directly and no longer sends the request upstream.

## reject {#reject}

```text
^https://ads\.example\.com/ reject
```

On a match, ends the request with a 404 status code and an empty body, without sending anything upstream.

## reject-drop {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

In a rewrite line, it produces the same 404 empty response as `reject`, not the silent connection-drop handling found in filter rules.

## reject-no-drop {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

It is likewise handled as `reject`'s 404 empty response, and has no behavioral difference from `reject-drop` in rewrites.

## reject-200 {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

Answers with a 200 status code and an empty body.

## reject-img {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

Returns a 1×1 GIF with the 200 status code, with `Content-Type: image/gif`.

## reject-tinygif {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

Same as `reject-img`, returning a 200 status code and a 1×1 GIF.

## reject-dict {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

Returns a 200 with the body `{}` and content type `application/json`.

## reject-array {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

Returns a 200 with the body `[]` and content type `application/json`.

## reject-video {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

Returns a 200 with an empty body and sets the content type to `video/mp4`.

In redirects and rewrite targets, constructs such as `$1` reference capture groups of the URL regex.

## ^https://old\.example\.com/(.*) https://new.example.com/$1 302 {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

The action name may be placed after the target string, for example writing the regex and target first and the status code last.

## ^https://old\.example\.com/(.*) https://new.example.com/$1 {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

When only the regex and target are written without an action, it is handled as the `header` action, that is, rewriting the request address and continuing to send.

## 302 {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

On a match, it directly returns 302 with `Location` set to the address after target string substitution; the request is not sent upstream under the original URL.

## 307 {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

The behavior is the same as `302`, except the status code is 307.

## header {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
^https://old\.example\.com/(.*) https://new.example.com/$1
```

This action replaces the request URL with the target string and then requests upstream using the new URL. The action name may be written after the target, and writing only the target has the same effect.

## url {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

This is another way of writing it, with the same meaning as the `url` form in [Rewrite lines](../../url-rewrite.md#url-rewrite).

Header and body actions may carry a `request-` or `response-` prefix, restricting them to the request direction or response direction respectively; without a prefix they act on the request by default. When several groups of actions are written in one line, they process the same message in the order they appear.

## request- {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

The `request-` prefix restricts the following header action to the request.

## response- {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

The `response-` prefix restricts the following header action to the response.

## No prefix {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

A header action without a prefix applies to request headers.

## header-add {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

On a match, appends the listed header name-value pairs to the message headers; if a header with the same name already exists, the old value is kept and the new value is sent together as an additional value.

## header-replace {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

On a match, replaces the value of an already existing header with that name with the given value; if the message has no such header, it is not added.

## header-del {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

On a match, deletes the listed headers; headers that did not exist are unaffected.

## header-replace-regex {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

On a match, performs a regex replacement on the value of the header with that name, and `$1` and the like in the replacement string reference capture groups of that regex; if the header does not exist, nothing is done.

Multiple pairs of regex replacements or groups of JSON edits may be written on the same line; they act on the same body in the order written.

## request- {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

The `request-` body prefix restricts the action to the request body.

## response- {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

The `response-` body prefix restricts the action to the response body.

## No prefix {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

A body action without a prefix rewrites the request body by default.

## data.ads[0] {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

The value after a key path is first tried as JSON, so numbers, booleans, `null`, objects, arrays and quoted strings keep their corresponding JSON types; content that cannot be parsed as JSON is treated as a string. `\xNN` in a string represents the corresponding byte, for example `\x20` is a space.

Key paths separate keys with dots and select array elements with `[n]`; a `$.` at the start of the path means starting from the body root, and that prefix is stripped during parsing.

## body-replace-regex {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

On a match, performs each pair of regex replacements on the body in the order written; the replacement string of each pair may use `$1` and the like to reference capture groups of that pair's regex.

## body-json-jq {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

On a match, transforms the JSON data in the body with the given jq expression. If the expression is wrapped in a matching pair of quotes on both sides, they are stripped first before parsing with jq.

## body-json-add {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

On a match, writes each value to the corresponding key path: the path is created if it does not exist, and an existing value is overwritten by the new value.

## body-json-replace {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

On a match, writes a new value only for key paths that already exist and whose current value is not `null`; pairs whose path does not exist or whose value is `null` are left as they are, while the other pairs continue to be processed.

## body-json-del {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

On a match, deletes all listed key paths.

The two mock actions use `key=value` arguments; argument names are case-insensitive, and when a name repeats the last value wins. `mock-request-body` replaces the request body sent upstream with the given data, while `mock-response-body` answers directly with the data.

## mock-request-body {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

On a match, the request body is replaced with the data specified by the arguments and sent upstream after setting the content type according to `data-type`; this action does not use a status code argument.

## mock-response-body {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

On a match, it directly constructs a response from the data given by the arguments without contacting upstream; `status-code` determines the status code (default 200), and `data-type` determines the content type.

## data-type {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` specifies the content type of the body, compared case-insensitively, defaulting to `text`. Allowed values are `json`, `text`, `text/event-stream`, `css`, `html`, `javascript`, `plain`, `png`, `gif`, `jpeg`, `tiff`, `svg`, `mp4` and `form-data`.

Each value corresponds to a fixed `Content-Type`: for example `json` corresponds to `application/json`, `text` and `plain` correspond to `text/plain; charset=utf-8`; `css`, `html` and `javascript` also carry the UTF-8 charset parameter, while the remaining media types map to standard types by extension.

## data {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

`data` is the inline body content, empty by default; when the content contains whitespace, wrap it in quotes as a single value.

## data-path {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

`data-path` specifies the file path carrying the body. When given, the file's content is used directly and `data` is ignored. If `mock-data-is-base64=true` is also written, the file text is decoded as base64 and the decoded result is the actual body.

## mock-data-is-base64 {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

`mock-data-is-base64` only recognizes `true` (case-insensitive); in that case the content of `data` or `data-path` is first decoded as base64 before becoming the actual body. When omitted or set to any other value, the data is used as is.

## status-code {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` specifies the response status code of `mock-response-body`, with a valid range of 200–599 and default 200; `mock-request-body` ignores this argument.
