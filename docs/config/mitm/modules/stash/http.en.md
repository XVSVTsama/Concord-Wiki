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

Entries join the profile's MITM `hostname` list. Matching
HTTPS is decrypted and handed to the HTTP engine, where the
rewrites, `mock` and `script` below act on its requests and
responses; plain HTTP does not depend on this list.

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

Its division of labour with `mitm` is by protocol: `mitm`
decides which HTTPS is decrypted, `force-http-engine` which
plain HTTP connections enter the HTTP engine, so that rewrites
and scripts act on them.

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

Each entry is `<URL regex> [<replacement>] <type>`,
space-separated, with no spaces inside a part. The regex
search-matches the whole URL; only the first matching entry
runs. The replacement replaces only the matched part, the
rest is kept, and capture groups may be referenced, as `$1`
above.

Rejections and redirects answer directly and later stages do
not run; after a `transparent` / `header` rewrite, `mock`
matches against the new URL.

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

Each entry is `<URL regex> <phase>-<action> <header name> [value]`,
with phase `request` or `response`, deciding whether request
or response headers are edited. All matching entries run in
list order, later ones seeing the headers earlier ones
changed; header names match case-insensitively.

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

Each entry is `<URL regex> <phase>-<action> …`, with phase
`request` or `response`. All matching entries run in list
order, later ones seeing the body earlier ones changed.

Key paths are as in Loon: `data.ads[0].id`, with an optional `$`
or `$.` prefix. The value written by `json-add` or
`json-replace` is the JSON value when written as JSON, and
that string otherwise.

### <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

The arguments are regex-and-replacement pairs, possibly several. Regex-replaces the body pair by pair, each pair seeing the previous result; neither part of a pair contains spaces, and the replacement may reference capture groups.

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

`match` decides which requests the entry answers: the regex
search-matches the whole URL, case-sensitively. With the same
entry's `text` / `base64`, `status-code` and `headers` it
forms one static response.

### <span class="concord-new-field">text</span> {#mock-text}

Type: string. Omitted: the body is empty (with `base64` in the same entry, `base64` wins).

```yaml
      text: '{"ok":true}'
```

`text` is the response body as text, with default
`Content-Type` `text/plain; charset=utf-8`; a `Content-Type`
in `headers` takes its place.

### <span class="concord-new-field">base64</span> {#mock-base64}

Type: string, base64-encoded. Omitted: the body is the same entry's `text`.

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` is the response body in base64, decoded for the
response, with default `Content-Type`
`application/octet-stream`. If both `text` and `base64` are
given, the body is the `base64` content; with neither, the
body is empty.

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

`headers` gives the response headers: a list value makes the
same-name header appear several times, all kept. With a
`Content-Type` entry, the final `Content-Type` is its value,
replacing the `text` / `base64` default.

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

`name` is the script name and also its `script-providers`
key: the code that runs is the same-named entry's `url`,
`path` or `payload`. One `name` may appear in several
`script` entries, hung on different `match` and `type`
values.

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

`match` decides which requests the entry hangs on: the regex
search-matches the whole URL, case-sensitively. With
`type: response` it still matches the original request's URL.

### <span class="concord-new-field">require-body</span> {#script-require-body}

Type: boolean. Omitted: `false`.

```yaml
      require-body: true
```

With `true` the script runs once the complete body has
arrived, the body in `$request.body` or `$response.body`;
with `false` it runs when the headers arrive and `body` does
not appear. It belongs with `binary-mode` and `max-size` on
the body-reading side: those two act only when a body is read.

### <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

Type: boolean. Omitted: `false`.

```yaml
      binary-mode: true
```

`binary-mode` decides the form of `body`: a string with
`false`, an `ArrayBuffer` with `true`. Used with
`require-body: true`, the body the script reads takes this
form.

### <span class="concord-new-field">max-size</span> {#script-max-size}

Type: integer (bytes). Omitted or `0`: the limit is the profile's `limits.max-body-size`.

```yaml
      max-size: 1048576
```

`max-size` is the limit on the body the script can read,
acting with `require-body: true`: a positive value is the
limit (not above `limits.body-buffer`), and `-1` takes the
full `limits.body-buffer`.

### <span class="concord-new-field">timeout</span> {#script-timeout}

Type: number (seconds), fractions allowed. Omitted: the script default timeout, `5` seconds.

```yaml
      timeout: 10
```

`timeout` is the per-run timeout in seconds, capped at `60`
seconds for HTTP scripts; a larger value counts as `60`, and
waiting time before the run counts into it. Scheduled scripts
have a different cap, see [`cron`'s `timeout`](cron.md#cron-timeout).

### <span class="concord-new-field">argument</span> {#script-argument}

Type: string. Omitted: empty.

```yaml
      argument: "region=${args.region}"
```

`argument` is the argument handed to the script, read as
`$argument`. An `${args.<name>}` inside it is filled first,
per the [filling rules](arguments.md#args-fill), so the
example ends as `region=` plus the chosen `region` value.
