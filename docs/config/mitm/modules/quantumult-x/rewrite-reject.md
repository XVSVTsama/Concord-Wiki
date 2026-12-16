---
description: "Concord MITM Quantumult X 重写：reject、reject-200、reject-img、reject-dict 与 reject-array 类型。"
---

# <span class="concord-new-title">`reject` / `reject-200` / `reject-img` / `reject-dict` / `reject-array`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-title">`reject`</span> {#reject}

```text
^https://ads\.example\.com/ url reject
```

### <span class="concord-new-title">参数</span> {#reject-params}

无参数，类型段必填；`reject-200`、`reject-img`、`reject-dict`、`reject-array` 同。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#reject-response}

命中时以 404 空响应直接应答，不发往上游。

### <span class="concord-new-title">后续阶段</span> {#reject-later}

Map Local 与后续阶段不再执行。

### <span class="concord-new-title">第一条命中</span> {#reject-first}

## <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### <span class="concord-new-title">参数</span> {#reject-200-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-200-target}

### <span class="concord-new-title">应答</span> {#reject-200-response}

命中时以 200 空响应直接应答，不发往上游，其余同 `reject`。

## <span class="concord-new-title">`reject-img`</span> {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### <span class="concord-new-title">参数</span> {#reject-img-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-img-target}

### <span class="concord-new-title">应答</span> {#reject-img-response}

命中时以 200 应答 1×1 GIF，`Content-Type: image/gif`，不发往上游，其余同 `reject`。

## <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">参数</span> {#reject-dict-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-dict-target}

### <span class="concord-new-title">应答</span> {#reject-dict-response}

命中时以 200 应答 `{}`，`Content-Type: application/json`，不发往上游，其余同 `reject`。

## <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### <span class="concord-new-title">参数</span> {#reject-array-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-array-target}

### <span class="concord-new-title">应答</span> {#reject-array-response}

命中时以 200 应答 `[]`，`Content-Type: application/json`，不发往上游，其余同 `reject`。
