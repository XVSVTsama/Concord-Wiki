# <span class="concord-new-title">mock</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-mock}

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

## <span class="concord-new-field">match</span> {#mock-match}

Type: URL regex, required.

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` decides which requests the entry answers: the regex search-matches the whole URL, case-sensitively.

### <span class="concord-new-title">Parts of the static response</span> {#mock-match-composition}

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      status-code: 200
      headers:
        Content-Type: application/json
```

## <span class="concord-new-field">text</span> {#mock-text}

Type: string. Omitted: the body is empty (with `base64` in the same entry, `base64` wins).

```yaml
      text: '{"ok":true}'
```

`text` is the response body as text, with default `Content-Type` `text/plain; charset=utf-8`.

### <span class="concord-new-title">`Content-Type` in `headers`</span> {#mock-text-content-type}

```yaml
      headers:
        Content-Type: application/json
```

A `Content-Type` in `headers` takes its place.

## <span class="concord-new-field">base64</span> {#mock-base64}

Type: string, base64-encoded. Omitted: the body is the same entry's `text`.

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` is the response body in base64, decoded for the response, with default `Content-Type` `application/octet-stream`.

### <span class="concord-new-title">Both `text` and `base64` given</span> {#mock-base64-both}

```yaml
      text: '{"ok":true}'
      base64: 'CgVUZXJyeQ=='
```

If both `text` and `base64` are given, the body is the `base64` content. With neither, the body is empty.

## <span class="concord-new-field">status-code</span> {#mock-status-code}

Type: integer. Omitted: `200`.

```yaml
      status-code: 201
```

## <span class="concord-new-field">headers</span> {#mock-headers}

Type: mapping, header names to values or value lists. Omitted: only the default `Content-Type`.

```yaml
      headers:
        Content-Type: application/json
        X-Tag:
          - a
          - b
```

### <span class="concord-new-title">List value</span> {#mock-headers-list}

```yaml
      headers:
        X-Tag:
          - a
          - b
```

A list value makes the same-name header appear several times, all kept.

### <span class="concord-new-title">`Content-Type`</span> {#mock-headers-content-type}

```yaml
      headers:
        Content-Type: application/json
```

With a `Content-Type` entry, the final `Content-Type` is its value, replacing the `text` / `base64` default.
