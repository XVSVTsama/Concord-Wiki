# <span class="concord-new-title">http</span> <span class="concord-new-badge">✦ New in Concord</span> {#http}

Each key under `http` holds a list, one entry per item.

## mitm {#http-mitm}

Each entry is one host to decrypt. With no port, 443 is meant:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
```

| Form | Notes |
|---|---|
| `*.example.com` | No port means 443 |
| `*.example.com:*` | All ports |
| `*.example.com:8443` | Only that port |

## force-http-engine {#http-force-http-engine}

Each entry is one host, as in Surge `[General]`'s
`force-http-engine-hosts`. Matching plain HTTP goes through the
HTTP engine, and its TLS is not decrypted:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

## url-rewrite {#http-url-rewrite}

The alias `rewrite` is the same as `url-rewrite`:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

Each entry is `<URL regex> [<replacement>] <type>`,
space-separated, with no spaces inside a part.

| Type | Replacement | Notes |
|---|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | Optional, or `-` | Answers with a rejection, in five shapes |
| `302`, `307` | Required | Redirects to the replacement target |
| `transparent`, `header` | Required | Rewrites the URL to the replacement and forwards |

## header-rewrite {#http-header-rewrite}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

Each entry is `<URL regex> <phase>-<action> <header name> [value]`,
with phase `request` or `response`.

| Action | Value | Notes |
|---|---|---|
| `add` | The remaining text to the end of the line, spaces allowed | Adds a header |
| `del` | None | Deletes the header |
| `replace` | The remaining text to the end of the line, spaces allowed | Replaces the header's value |
| `replace-regex` | `<regex> <replacement>` | Regex-replaces in the header's value; the replacement may contain spaces |

## body-rewrite {#http-body-rewrite}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Each entry is `<URL regex> <phase>-<action> …`, with phase
`request` or `response`.

| Action | Parameters | Notes |
|---|---|---|
| `replace-regex` | Regex and replacement in pairs | Regex-replaces in the body; neither part of a pair contains spaces |
| `jq` | jq expression | Runs jq on the body; the expression is the remaining text |
| `json-add` | Key paths and values in pairs | Writes only paths that are missing or `null` |
| `json-replace` | Key paths and values in pairs | Touches only paths that are neither `null` nor `false` |
| `json-del` | Key paths | Deletes only paths that are neither `null` nor `false` |

Key paths are as in Loon: `data.ads[0].id`, with an optional `$`
or `$.` prefix. The value written by `json-add` or
`json-replace` is the JSON value when written as JSON, and
that string otherwise.

## mock {#http-mock}

Each entry is a mapping:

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

- The default `Content-Type` for `text` is
  `text/plain; charset=utf-8`; for `base64` it is
  `application/octet-stream`. If both are given, the body is
  the `base64` content; with neither, the body is empty.
- With a `Content-Type` entry in `headers`, the final
  `Content-Type` is its value.

## script {#http-script}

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
| `max-size` | Integer | `0` | Body size limit |
| `timeout` | Number (seconds) | Unset | Script timeout |
| `argument` | String | Empty | The argument handed to the script |
