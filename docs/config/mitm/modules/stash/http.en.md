# <span class="concord-new-title">HTTP engine</span> <span class="concord-new-badge">✦ New in Concord</span> {#http}

Each key under `http` holds a list, one entry per item.

## <span class="concord-new-field">mitm</span> {#http-mitm}

Each entry is one host to decrypt. With no port, 443 is meant:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Type: list, each entry one host string, `*` wildcards allowed. Omitted: no hosts join the decryption list.

### <span class="concord-new-title">`*.example.com`</span> {#mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

No port means 443.

### <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

```yaml
http:
  mitm:
    - "*.example.com:*"
```

All ports.

### <span class="concord-new-title">`*.example.com:8443`</span> {#mitm-host-port}

```yaml
http:
  mitm:
    - "*.example.com:8443"
```

Only that port.

### <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

```yaml
http:
  mitm:
    - "-ads.example.com"
```

A `-` prefix is an exclusion entry; that host is not decrypted.

### <span class="concord-new-title">`hostname`</span> {#mitm-hostname}

```yaml
http:
  mitm:
    - "*.example.com"
```

Entries join the profile's MITM `hostname` list.

### <span class="concord-new-title">Matching HTTPS</span> {#mitm-matched-https}

```yaml
http:
  mitm:
    - "*.example.com"
```

Matching HTTPS is decrypted and handed to the HTTP engine. The rewrites, `mock` and `script` below act on its requests and responses.

### <span class="concord-new-title">Plain HTTP</span> {#mitm-plain-http}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

Plain HTTP does not depend on this list.

## <span class="concord-new-field">force-http-engine</span> {#http-force-http-engine}

Each entry is one host, as in Surge `[General]`'s
`force-http-engine-hosts`. Matching plain HTTP goes through the
HTTP engine, and its TLS is not decrypted:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

Type: list, each entry one host string, ports and `*` wildcards allowed. Omitted: no hosts join this list.

### <span class="concord-new-title">`mitm`</span> {#force-vs-mitm}

```yaml
http:
  mitm:
    - "*.example.com"
```

`mitm` decides which HTTPS is decrypted.

### <span class="concord-new-title">Division of `force-http-engine`</span> {#force-division}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

`force-http-engine` decides which plain HTTP connections enter the HTTP engine, so that rewrites and scripts act on them. The division is by protocol.

## <span class="concord-new-field">url-rewrite</span> {#http-url-rewrite}

The alias `rewrite` is the same as `url-rewrite`; entries
under the two keys share one list semantics:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Type: list, each entry one string. Omitted: no URL rewrite entries.

### <span class="concord-new-title">`<URL regex> [<replacement>] <type>`</span> {#url-rewrite-form}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

Each entry takes this form. The parts are space-separated, with no spaces inside a part.

### <span class="concord-new-title">Regex matching</span> {#url-rewrite-matching}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

The regex search-matches the whole URL. Only the first matching entry runs.

### <span class="concord-new-title">Replacement and capture groups</span> {#url-rewrite-replacement}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

The replacement replaces only the matched part; the rest is kept. Capture groups may be referenced, as `$1` above.

### <span class="concord-new-title">Rejections and redirects</span> {#url-rewrite-direct-answer}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

Rejections and redirects answer directly. Later stages do not run.

### <span class="concord-new-title">After `transparent` / `header`</span> {#url-rewrite-after}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

After a `transparent` / `header` rewrite, `mock` matches against the new URL.

### <span class="concord-new-title">reject</span> {#reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject
    - ^https://ads\.example\.com/ - reject
```

The replacement may be omitted or written `-`. Answered with a 404 empty response, not sent upstream.

### <span class="concord-new-title">reject-200</span> {#reject-200}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-200
    - ^https://ads\.example\.com/ - reject-200
```

The replacement may be omitted or written `-`. Answered with a 200 empty response.

### <span class="concord-new-title">reject-img</span> {#reject-img}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-img
    - ^https://ads\.example\.com/ - reject-img
```

The replacement may be omitted or written `-`. Answered with a 200 1×1 GIF.

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-dict
    - ^https://ads\.example\.com/ - reject-dict
```

The replacement may be omitted or written `-`. Answered with a 200 `{}`.

### <span class="concord-new-title">reject-array</span> {#reject-array}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-array
    - ^https://ads\.example\.com/ - reject-array
```

The replacement may be omitted or written `-`. Answered with a 200 `[]`.

### <span class="concord-new-title">302</span> {#302}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

The replacement is required. Redirects with 302; `Location` is the target the replacement gives, with an empty body.

### <span class="concord-new-title">307</span> {#307}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 307
```

The replacement is required. Redirects with 307; `Location` is the target the replacement gives, with an empty body.

### <span class="concord-new-title">transparent</span> {#transparent}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

The replacement is required. The URL is rewritten with the replacement and forwarded, without notifying the client.

### <span class="concord-new-title">header</span> {#header}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

The replacement is required. The URL is rewritten with the replacement and forwarded, without notifying the client.

## <span class="concord-new-field">header-rewrite</span> {#http-header-rewrite}

Type: list, each entry one string. Omitted: no header rewrite entries.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

### <span class="concord-new-title">`<URL regex> <phase>-<action> <header name> [value]`</span> {#header-rewrite-form}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

Each entry takes this form. The phase is `request` or `response`, deciding whether request or response headers are edited.

### <span class="concord-new-title">Execution order</span> {#header-rewrite-order}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
```

All matching entries run in list order. Later ones see the headers earlier ones changed.

### <span class="concord-new-title">Header-name matching</span> {#header-rewrite-name-matching}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

Header names match case-insensitively.

### <span class="concord-new-title">add</span> {#header-rewrite-add}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

The value is the rest of the line and may contain spaces. Appends one header; an existing header of the same name coexists with it.

### <span class="concord-new-title">del</span> {#header-rewrite-del}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

No value is written. Deletes all values of that header.

### <span class="concord-new-title">replace</span> {#header-rewrite-replace}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace Server concord
```

The value is the rest of the line and may contain spaces. Replaces all values of that header with this one.

### <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

The value is `<regex> <replacement>`. Regex-replaces each value of that header, all matches; the replacement may contain spaces and reference capture groups.

## <span class="concord-new-field">body-rewrite</span> {#http-body-rewrite}

Type: list, each entry one string. Omitted: no body rewrite entries.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

### <span class="concord-new-title">`<URL regex> <phase>-<action> …`</span> {#body-rewrite-form}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

Each entry takes this form. The phase is `request` or `response`.

### <span class="concord-new-title">Execution order</span> {#body-rewrite-order}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
```

All matching entries run in list order. Later ones see the body earlier ones changed.

### <span class="concord-new-title">Key paths</span> {#body-rewrite-key-path}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads[0].id
```

Key paths are as in Loon: `data.ads[0].id`, with an optional `$` or `$.` prefix.

### <span class="concord-new-title">Value written by `json-add`, `json-replace`</span> {#body-rewrite-json-value}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

The written value is the JSON value when written as JSON. Otherwise it is that string.

### <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

The arguments are regex-and-replacement pairs, possibly several. The body is regex-replaced pair by pair, each pair seeing the previous result.

#### <span class="concord-new-title">Form of each pair</span> {#body-replace-regex-pairs}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Neither part of a pair contains spaces. The replacement may reference capture groups.

### <span class="concord-new-title">jq</span> {#body-rewrite-jq}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

The argument is a jq expression, the rest of the line, which may contain spaces. Runs jq on the body.

### <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

The arguments are key-path-and-value pairs. Writes only paths that are missing or `null`.

### <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-replace data.ad false
```

The arguments are key-path-and-value pairs. Touches only paths that are neither `null` nor `false`.

### <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads
```

The argument is a key path. Deletes only paths that are neither `null` nor `false`.

## <span class="concord-new-field">mock</span> {#http-mock}

Each entry is a mapping giving matching requests a static
response; the request does not go upstream, and only the
first matching entry runs:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

### <span class="concord-new-field">match</span> {#mock-match}

Type: URL regex, required.

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` decides which requests the entry answers: the regex search-matches the whole URL, case-sensitively.

#### <span class="concord-new-title">Parts of the static response</span> {#mock-match-composition}

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      status-code: 200
      headers:
        Content-Type: application/json
```

With the same entry's `text` / `base64`, `status-code` and `headers` it forms one static response.

### <span class="concord-new-field">text</span> {#mock-text}

Type: string. Omitted: the body is empty (with `base64` in the same entry, `base64` wins).

```yaml
      text: '{"ok":true}'
```

`text` is the response body as text, with default `Content-Type` `text/plain; charset=utf-8`.

#### <span class="concord-new-title">`Content-Type` in `headers`</span> {#mock-text-content-type}

```yaml
      headers:
        Content-Type: application/json
```

A `Content-Type` in `headers` takes its place.

### <span class="concord-new-field">base64</span> {#mock-base64}

Type: string, base64-encoded. Omitted: the body is the same entry's `text`.

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` is the response body in base64, decoded for the response, with default `Content-Type` `application/octet-stream`.

#### <span class="concord-new-title">Both `text` and `base64` given</span> {#mock-base64-both}

```yaml
      text: '{"ok":true}'
      base64: 'CgVUZXJyeQ=='
```

If both `text` and `base64` are given, the body is the `base64` content. With neither, the body is empty.

### <span class="concord-new-field">status-code</span> {#mock-status-code}

Type: integer. Omitted: `200`.

```yaml
      status-code: 201
```

`status-code` is the response status, independent of the body
source (`text` / `base64`).

### <span class="concord-new-field">headers</span> {#mock-headers}

Type: mapping, header names to values or value lists. Omitted: only the default `Content-Type`.

```yaml
      headers:
        Content-Type: application/json
        X-Tag:
          - a
          - b
```

`headers` gives the response headers.

#### <span class="concord-new-title">List value</span> {#mock-headers-list}

```yaml
      headers:
        X-Tag:
          - a
          - b
```

A list value makes the same-name header appear several times, all kept.

#### <span class="concord-new-title">`Content-Type`</span> {#mock-headers-content-type}

```yaml
      headers:
        Content-Type: application/json
```

With a `Content-Type` entry, the final `Content-Type` is its value, replacing the `text` / `base64` default.

## <span class="concord-new-field">script</span> {#http-script}

Each entry is a mapping, and `name` corresponds to the script
in the same-named [`script-providers`](cron.md#script-providers) entry:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

### <span class="concord-new-field">name</span> {#script-name}

Type: string, required.

```yaml
      name: clean
```

`name` is the script name and also its `script-providers` key: the code that runs is the same-named entry's `url`, `path` or `payload`.

#### <span class="concord-new-title">One `name`, several entries</span> {#script-name-multiple}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

One `name` may appear in several `script` entries, hung on different `match` and `type` values.

### <span class="concord-new-field">type</span> {#script-type}

Values: `request`, `response`; required.

```yaml
      type: response
```

Within one stage, the first entry whose `match` hits runs; the rest do not.

#### <span class="concord-new-title">request</span> {#script-type-request}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
```

`request` runs before the request is sent.

#### <span class="concord-new-title">response</span> {#script-type-response}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

`response` runs after the response returns, before it is handed to the client.

### <span class="concord-new-field">match</span> {#script-match}

Type: URL regex, required.

```yaml
      match: ^https://api\.example\.com/
```

`match` decides which requests the entry hangs on: the regex search-matches the whole URL, case-sensitively.

#### <span class="concord-new-title">What `type: response` matches</span> {#script-match-response}

```yaml
      match: ^https://api\.example\.com/
      type: response
```

With `type: response` it still matches the original request's URL.

### <span class="concord-new-field">require-body</span> {#script-require-body}

Type: boolean. Omitted: `false`.

```yaml
      require-body: true
```

#### <span class="concord-new-title">`require-body: true`</span> {#script-require-body-true}

```yaml
      require-body: true
```

With `true` the script runs once the complete body has arrived, the body in `$request.body` or `$response.body`.

#### <span class="concord-new-title">`require-body: false`</span> {#script-require-body-false}

```yaml
      require-body: false
```

With `false` it runs when the headers arrive and `body` does not appear.

#### <span class="concord-new-title">`binary-mode`, `max-size`</span> {#script-body-reading-group}

```yaml
      require-body: true
      binary-mode: true
      max-size: 1048576
```

It belongs with `binary-mode` and `max-size` on the body-reading side. Those two act only when a body is read.

### <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

Type: boolean. Omitted: `false`.

```yaml
      binary-mode: true
```

`binary-mode` decides the form of `body`: a string with `false`, an `ArrayBuffer` with `true`.

#### <span class="concord-new-title">Used with `require-body: true`</span> {#script-binary-mode-with-body}

```yaml
      require-body: true
      binary-mode: true
```

Used with `require-body: true`, the body the script reads takes this form.

### <span class="concord-new-field">max-size</span> {#script-max-size}

Type: integer (bytes). Omitted or `0`: the limit is the profile's `limits.max-body-size`.

```yaml
      max-size: 1048576
```

`max-size` is the limit on the body the script can read, acting with `require-body: true`.

#### <span class="concord-new-title">Positive value</span> {#script-max-size-positive}

```yaml
      max-size: 1048576
```

A positive value is the limit, not above `limits.body-buffer`.

#### <span class="concord-new-title">`max-size: -1`</span> {#script-max-size-minus-one}

```yaml
      max-size: -1
```

`-1` takes the full `limits.body-buffer`.

### <span class="concord-new-field">timeout</span> {#script-timeout}

Type: number (seconds), fractions allowed. Omitted: the script default timeout, `5` seconds.

```yaml
      timeout: 10
```

`timeout` is the per-run timeout in seconds, capped at `60` seconds for HTTP scripts; a larger value counts as `60`.

#### <span class="concord-new-title">Waiting before the run</span> {#script-timeout-waiting}

```yaml
      timeout: 10
```

Waiting time before the run counts into it.

#### <span class="concord-new-title">Cap for scheduled scripts</span> {#script-timeout-cron}

```yaml
cron:
  script:
    - name: daily
      timeout: 10
```

Scheduled scripts have a different cap, see [`cron`'s `timeout`](cron.md#cron-timeout).

### <span class="concord-new-field">argument</span> {#script-argument}

Type: string. Omitted: empty.

```yaml
      argument: "region=${args.region}"
```

`argument` is the argument handed to the script, read as `$argument`.

#### <span class="concord-new-title">`${args.region}`</span> {#script-argument-fill}

```yaml
      argument: "region=${args.region}"
```

An `${args.<name>}` inside it is filled first, per the [filling rules](arguments.md#args-fill), so the example ends as `region=` plus the chosen `region` value.