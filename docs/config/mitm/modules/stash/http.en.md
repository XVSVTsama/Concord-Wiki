# <span class="concord-new-title">HTTP engine</span> <span class="concord-new-badge">✦ New in Concord</span> {#http}

Each key under `http` holds a list, one entry per item:

| Name | Each entry | Notes |
|---|---|---|
| `mitm` | A host | Hosts to decrypt |
| `force-http-engine` | A host | Hosts whose plain HTTP goes through the HTTP engine |
| `url-rewrite` (alias `rewrite`) | A string | URL rewrites, redirects and rejections |
| `header-rewrite` | A string | Header rewrites |
| `body-rewrite` | A string | Body rewrites |
| `mock` | A mapping | Static responses |
| `script` | A mapping | Request/response scripts |

## <span class="concord-new-field">Hosts to decrypt (mitm)</span> {#http-mitm}

Each entry is one host to decrypt. With no port, 443 is meant:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Type: list, each entry one host string, `*` wildcards allowed. Omitted: no hosts join the decryption list.

`*.example.com`: No port means 443.

`*.example.com:*`: All ports.

`*.example.com:8443`: Only that port.

`-ads.example.com`: A `-` prefix is an exclusion entry; that host is not decrypted.

Entries join the profile's MITM `hostname` list. Matching
HTTPS is decrypted and handed to the HTTP engine, where the
rewrites, `mock` and `script` below act on its requests and
responses; plain HTTP does not depend on this list.

## <span class="concord-new-field">Hosts forced through the HTTP engine (force-http-engine)</span> {#http-force-http-engine}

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

## <span class="concord-new-field">URL rewrite (url-rewrite)</span> {#http-url-rewrite}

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

| Type | Replacement | Notes |
|---|---|---|
| `reject` | Optional, or `-` | Answers 404 with an empty body, nothing goes upstream |
| `reject-200` | Optional, or `-` | Answers 200 with an empty body |
| `reject-img` | Optional, or `-` | Answers 200 with a 1×1 GIF |
| `reject-dict` | Optional, or `-` | Answers 200 with `{}` |
| `reject-array` | Optional, or `-` | Answers 200 with `[]` |
| `302`, `307` | Required | Redirects with that status, `Location` the replacement target, empty body |
| `transparent`, `header` | Required | Rewrites the URL to the replacement and forwards, without notifying the client |

Rejections and redirects answer directly and later stages do
not run; after a `transparent` / `header` rewrite, `mock`
matches against the new URL.

## <span class="concord-new-field">Header rewrite (header-rewrite)</span> {#http-header-rewrite}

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

| Action | Value | Notes |
|---|---|---|
| `add` | The remaining text to the end of the line, spaces allowed | Appends a header; an existing same-name header coexists |
| `del` | None | Deletes all values of the header |
| `replace` | The remaining text to the end of the line, spaces allowed | Replaces all values of the header with this one |
| `replace-regex` | `<regex> <replacement>` | Regex-replaces in each value of the header, all matches; the replacement may contain spaces and capture references |

## <span class="concord-new-field">Body rewrite (body-rewrite)</span> {#http-body-rewrite}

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

| Action | Parameters | Notes |
|---|---|---|
| `replace-regex` | Regex and replacement in pairs, several pairs allowed | Regex-replaces in the body, pair by pair, later pairs seeing earlier results; neither part of a pair contains spaces, and the replacement may reference capture groups |
| `jq` | jq expression | Runs jq on the body; the expression is the remaining text, spaces allowed |
| `json-add` | Key paths and values in pairs | Writes only paths that are missing or `null` |
| `json-replace` | Key paths and values in pairs | Touches only paths that are neither `null` nor `false` |
| `json-del` | Key paths | Deletes only paths that are neither `null` nor `false` |

Key paths are as in Loon: `data.ads[0].id`, with an optional `$`
or `$.` prefix. The value written by `json-add` or
`json-replace` is the JSON value when written as JSON, and
that string otherwise.

## <span class="concord-new-field">Static response (mock)</span> {#http-mock}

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

| Name | Type | Default | Notes |
|---|---|---|---|
| `match` | URL regex | Required | The requests matched |
| `text` | String | Empty | The response body |
| `base64` | String | — | The response body in base64 |
| `status-code` | Integer | `200` | The response status |
| `headers` | Mapping | Empty | Header names to values or value lists |

### <span class="concord-new-field">Requests matched (match)</span> {#mock-match}

Type: URL regex, required.

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` decides which requests the entry answers: the regex
search-matches the whole URL, case-sensitively. With the same
entry's `text` / `base64`, `status-code` and `headers` it
forms one static response.

### <span class="concord-new-field">Response body text (text)</span> {#mock-text}

Type: string. Omitted: the body is empty (with `base64` in the same entry, `base64` wins).

```yaml
      text: '{"ok":true}'
```

`text` is the response body as text, with default
`Content-Type` `text/plain; charset=utf-8`; a `Content-Type`
in `headers` takes its place.

### <span class="concord-new-field">Base64-encoded response body (base64)</span> {#mock-base64}

Type: string, base64-encoded. Omitted: the body is the same entry's `text`.

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` is the response body in base64, decoded for the
response, with default `Content-Type`
`application/octet-stream`. If both `text` and `base64` are
given, the body is the `base64` content; with neither, the
body is empty.

### <span class="concord-new-field">Response status code (status-code)</span> {#mock-status-code}

Type: integer. Omitted: `200`.

```yaml
      status-code: 201
```

`status-code` is the response status, independent of the body
source (`text` / `base64`).

### <span class="concord-new-field">Response headers (headers)</span> {#mock-headers}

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

## <span class="concord-new-field">Request/response scripts (script)</span> {#http-script}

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

| Name | Type | Default | Notes |
|---|---|---|---|
| `name` | String | Required | The script name, also its `script-providers` key |
| `type` | `request` / `response` | Required | The phase |
| `match` | URL regex | Required | The requests matched |
| `require-body` | Boolean | `false` | With `true`, waits for the complete body |
| `binary-mode` | Boolean | `false` | With `true`, the body is handed to the script as bytes |
| `max-size` | Integer | `0` | Body size limit (bytes) |
| `timeout` | Number (seconds) | Script default `5` | Script timeout |
| `argument` | String | Empty | The argument handed to the script |

### <span class="concord-new-field">Script name (name)</span> {#script-name}

Type: string, required.

```yaml
      name: clean
```

`name` is the script name and also its `script-providers`
key: the code that runs is the same-named entry's `url`,
`path` or `payload`. One `name` may appear in several
`script` entries, hung on different `match` and `type`
values.

### <span class="concord-new-field">Script stage (type)</span> {#script-type}

Values: `request`, `response`; required.

```yaml
      type: response
```

`type` decides the phase the script runs in: `request`
before the request is sent, `response` after the response
returns and before it reaches the client. Within one phase,
the first entry whose `match` hits runs; the rest do not.

### <span class="concord-new-field">Requests matched (match)</span> {#script-match}

Type: URL regex, required.

```yaml
      match: ^https://api\.example\.com/
```

`match` decides which requests the entry hangs on: the regex
search-matches the whole URL, case-sensitively. With
`type: response` it still matches the original request's URL.

### <span class="concord-new-field">Wait for the full body (require-body)</span> {#script-require-body}

Type: boolean. Omitted: `false`.

```yaml
      require-body: true
```

With `true` the script runs once the complete body has
arrived, the body in `$request.body` or `$response.body`;
with `false` it runs when the headers arrive and `body` does
not appear. It belongs with `binary-mode` and `max-size` on
the body-reading side: those two act only when a body is read.

### <span class="concord-new-field">Binary body mode (binary-mode)</span> {#script-binary-mode}

Type: boolean. Omitted: `false`.

```yaml
      binary-mode: true
```

`binary-mode` decides the form of `body`: a string with
`false`, an `ArrayBuffer` with `true`. Used with
`require-body: true`, the body the script reads takes this
form.

### <span class="concord-new-field">Body size limit (max-size)</span> {#script-max-size}

Type: integer (bytes). Omitted or `0`: the limit is the profile's `limits.max-body-size`.

```yaml
      max-size: 1048576
```

`max-size` is the limit on the body the script can read,
acting with `require-body: true`: a positive value is the
limit (not above `limits.body-buffer`), and `-1` takes the
full `limits.body-buffer`.

### <span class="concord-new-field">Timeout (timeout)</span> {#script-timeout}

Type: number (seconds), fractions allowed. Omitted: the script default timeout, `5` seconds.

```yaml
      timeout: 10
```

`timeout` is the per-run timeout in seconds, capped at `60`
seconds for HTTP scripts; a larger value counts as `60`, and
waiting time before the run counts into it. Scheduled scripts
have a different cap, see [`cron`'s `timeout`](cron.md#cron-timeout).

### <span class="concord-new-field">Script argument (argument)</span> {#script-argument}

Type: string. Omitted: empty.

```yaml
      argument: "region=${args.region}"
```

`argument` is the argument handed to the script, read as
`$argument`. An `${args.<name>}` inside it is filled first,
per the [filling rules](arguments.md#args-fill), so the
example ends as `region=` plus the chosen `region` value.
