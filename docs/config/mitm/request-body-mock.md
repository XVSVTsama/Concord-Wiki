---
description: "Concord MITM 重写行 request-body-mock：以固定数据作为请求体发往上游。"
---

# request-body-mock {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

## 参数 {#request-body-mock-parameters}

每条规则接受的参数与 [`map-local`](map-local.md#map-local) 一致，唯一区别是不能写 `status-code`，因为这里不生成应答。

## 第一条命中 {#request-body-mock-first-match}

同样只应用第一条命中的规则：把规则提供的数据作为新的请求正文交给上游，即使原请求本身没有正文也会写入。

## 发往上游的请求头 {#request-body-mock-upstream-headers}

`header` 中给出的头部会覆盖原请求里的同名头；若 `header` 没有写 `Content-Type`，请求会使用 `data-type` 对应的默认类型（覆盖原有类型）。

### 不再出现的头部 {#request-body-mock-removed-headers}

`Content-Encoding`、`Transfer-Encoding` 和 `Trailer` 会被删除，不再随请求发送；`Content-Length` 则按新正文的实际长度重新设置。

## 后续阶段 {#request-body-mock-later-stages}

随后执行的请求正文重写和请求脚本，读到的都是替换之后的新正文。
