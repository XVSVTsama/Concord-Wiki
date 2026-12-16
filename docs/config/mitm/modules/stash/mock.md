# <span class="concord-new-title">mock</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-mock}

每项是一个映射，给命中的请求一个静态应答，请求不发往上游；
只执行第一条命中的项：

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

## <span class="concord-new-field">match</span> {#mock-match}

类型：URL 正则，必填。

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` 决定该项应答哪些请求：正则对完整 URL 做搜索匹配，区分大小写。

### <span class="concord-new-title">静态应答的组成</span> {#mock-match-composition}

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

类型：字符串。省略时：正文为空（同项给了 `base64` 时以 `base64` 为准）。

```yaml
      text: '{"ok":true}'
```

`text` 是应答正文的文本形式，缺省 `Content-Type` 为 `text/plain; charset=utf-8`。

### <span class="concord-new-title">`headers` 中的 `Content-Type`</span> {#mock-text-content-type}

```yaml
      headers:
        Content-Type: application/json
```

`headers` 里写了 `Content-Type` 时以其值为准。

## <span class="concord-new-field">base64</span> {#mock-base64}

类型：字符串，base64 编码。省略时：正文取同项的 `text`。

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` 是应答正文的 base64 形式，解码后应答，缺省 `Content-Type` 为 `application/octet-stream`。

### <span class="concord-new-title">`text` 与 `base64` 都给</span> {#mock-base64-both}

```yaml
      text: '{"ok":true}'
      base64: 'CgVUZXJyeQ=='
```

`text` 与 `base64` 都给时正文为 `base64` 的内容。都不写时正文为空。

## <span class="concord-new-field">status-code</span> {#mock-status-code}

类型：整数。省略时：`200`。

```yaml
      status-code: 201
```

## <span class="concord-new-field">headers</span> {#mock-headers}

类型：映射，头名到值或值列表。省略时：只有缺省 `Content-Type`。

```yaml
      headers:
        Content-Type: application/json
        X-Tag:
          - a
          - b
```

### <span class="concord-new-title">值写列表</span> {#mock-headers-list}

```yaml
      headers:
        X-Tag:
          - a
          - b
```

值写列表时同名头出现多条，全部保留。

### <span class="concord-new-title">`Content-Type`</span> {#mock-headers-content-type}

```yaml
      headers:
        Content-Type: application/json
```

含 `Content-Type` 时最终 `Content-Type` 为其值，取代 `text` / `base64` 的缺省值。
