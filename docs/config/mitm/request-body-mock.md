---
description: "Concord MITM 重写行 request-body-mock：以固定数据作为请求体发往上游。"
---

# <span class="concord-new-title">request-body-mock</span> <span class="concord-new-badge">✦ Concord 新增</span> {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

## <span class="concord-new-field">参数</span> {#request-body-mock-parameters}

参数与 [`map-local`](map-local.md#map-local) 相同。参数集合不含 `status-code`。

## <span class="concord-new-field">第一条命中</span> {#request-body-mock-first-match}

只执行第一条命中的行。其数据作为请求体发往上游，原本无请求体的请求也一样。

## <span class="concord-new-field">发往上游的请求头</span> {#request-body-mock-upstream-headers}

`header` 给出的头部取代同名原请求头。未给出 `Content-Type` 时，请求带 `data-type` 的缺省值。

### <span class="concord-new-field">不再出现的头部</span> {#request-body-mock-removed-headers}

- `Content-Encoding`
- `Transfer-Encoding`
- `Trailer`

以上头部不再出现。长度与新正文一致。

## <span class="concord-new-field">后续阶段</span> {#request-body-mock-later-stages}

其后的请求体重写与请求脚本看到的是替换后的正文。
