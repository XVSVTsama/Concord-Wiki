# <span class="concord-new-title">mock</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-mock}

Each item is a mapping giving matching requests a static answer without sending them upstream; only the first matching item runs:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      status-code: 200
      headers:
        Content-Type: application/json
```

## <span class="concord-new-field">match</span> {#mock-match}

```yaml
    - match: ^https://api\.example\.com/ping
```

Type: URL regex, required. The regex search-matches the full URL, case-sensitively, deciding which requests the item answers.

## <span class="concord-new-field">text</span> {#mock-text}

```yaml
      text: '{"ok":true}'
```

Type: string. The answer body as text, with default `Content-Type` `text/plain; charset=utf-8`; omitted with no `base64` in the item, the body is empty.

## <span class="concord-new-field">base64</span> {#mock-base64}

```yaml
      base64: 'CgVUZXJyeQ=='
```

Type: string, base64-encoded. Decoded, it is the answer body, with default `Content-Type` `application/octet-stream`; given together with `text`, `base64` wins.

## <span class="concord-new-field">status-code</span> {#mock-status-code}

```yaml
      status-code: 201
```

Type: integer. Omitted: `200`.

## <span class="concord-new-field">headers</span> {#mock-headers}

```yaml
      headers:
        X-Tag: [a, b]
```

Type: mapping of header names to a value or value list; omitted, only the default `Content-Type` is present. A list value yields repeated headers, all kept, and a `Content-Type` here replaces the `text` / `base64` default.
