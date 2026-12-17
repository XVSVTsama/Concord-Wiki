# <span class="concord-new-title">mock</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-mock}

Mock 直接返回静态响应，请求不会发往上游；按列表顺序只执行第一条命中的项。需要动态响应时使用 JavaScript 脚本：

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

类型：URL 正则，必填。正则对完整 URL 做搜索匹配，区分大小写。

## <span class="concord-new-field">text</span> {#mock-text}

```yaml
      text: '{"ok":true}'
```

类型：字符串。应答正文的文本形式，缺省 `Content-Type` 为 `text/plain; charset=utf-8`；省略且同项无 `base64` 时正文为空。

## <span class="concord-new-field">base64</span> {#mock-base64}

```yaml
      base64: 'CgVUZXJyeQ=='
```

类型：字符串，使用标准 base64 编码。按标准 base64 解码后为应答正文，缺省 `Content-Type` 为 `application/octet-stream`；与 `text` 都给时以 `base64` 为准。

## <span class="concord-new-field">status-code</span> {#mock-status-code}

```yaml
      status-code: 201
```

类型：整数。省略时：`200`。

## <span class="concord-new-field">headers</span> {#mock-headers}

```yaml
      headers:
        X-Tag: [a, b]
```

类型：映射，头名到值或值列表，省略时只有缺省 `Content-Type`；值写列表时同名头出现多条、全部保留，含 `Content-Type` 时以其值取代 `text` / `base64` 的缺省值。
