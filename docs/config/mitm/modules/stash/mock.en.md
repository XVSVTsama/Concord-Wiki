# mock {#http-mock}

`http.mock` returns a static response directly without sending the request upstream; items match in list order, and only the first matching item executes. Dynamic responses are provided by JavaScript scripts:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      status-code: 200
      headers:
        Content-Type: application/json
```

## match {#mock-match}

```yaml
    - match: ^https://api\.example\.com/ping
```

Type: URL regex, required. The regex search-matches against the full URL and is case-sensitive.

## text {#mock-text}

```yaml
      text: '{"ok":true}'
```

Type: string, returned as the text body; when `Content-Type` is not specified through `headers`, it defaults to `text/plain; charset=utf-8`. When omitted and the item has no `base64`, the body is empty.

## base64 {#mock-base64}

```yaml
      base64: 'CgVUZXJyeQ=='
```

Type: string, whose content uses standard base64 encoding. The decoded bytes form the response body, with a default `Content-Type` of `application/octet-stream`; when both `text` and `base64` are given in one item, `base64` wins, and invalid encoding causes the item to be ignored.

## status-code {#mock-status-code}

```yaml
      status-code: 201
```

Type: integer; when omitted it is `200`. A value that is not a valid HTTP status code causes the item to be ignored.

## headers {#mock-headers}

```yaml
      headers:
        X-Tag: [a, b]
```

Type: mapping, with header names as keys and a single header value or a list of header values as values; when omitted, only the default `Content-Type` is present. When the value is a list, multiple headers of the same name appear in order and all are kept; when `Content-Type` is given explicitly, its value overrides the default produced by `text` / `base64`.
