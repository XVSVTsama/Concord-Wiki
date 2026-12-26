# mock {#http-mock}

`http.mock` 直接返回静态响应，请求不会发往上游；条目按列表顺序匹配，只执行第一条命中的项。动态响应由 JavaScript 脚本提供：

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

类型：URL 正则，必填。正则对完整 URL 做搜索匹配，区分大小写。

## text {#mock-text}

```yaml
      text: '{"ok":true}'
```

类型：字符串，作为文本正文返回；没有通过 `headers` 指定 `Content-Type` 时默认使用 `text/plain; charset=utf-8`。省略且同一项没有 `base64` 时，正文为空。

## base64 {#mock-base64}

```yaml
      base64: 'CgVUZXJyeQ=='
```

类型：字符串，内容采用标准 base64 编码。解码后的字节作为响应正文，默认 `Content-Type` 为 `application/octet-stream`；同一项同时给出 `text` 与 `base64` 时以 `base64` 为准，编码不合法会使该项被忽略。

## status-code {#mock-status-code}

```yaml
      status-code: 201
```

类型：整数，省略时为 `200`。不是合法 HTTP 状态码的值会使该项被忽略。

## headers {#mock-headers}

```yaml
      headers:
        X-Tag: [a, b]
```

类型：映射，键是头名，值是单个头值或头值列表；省略时只带默认的 `Content-Type`。值为列表时，同名头会按顺序出现多条并全部保留；显式给出 `Content-Type` 时，它的值会覆盖 `text` / `base64` 产生的默认值。
