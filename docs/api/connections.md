---
description: "外部控制 API 的连接列表、关闭连接与 DNS 查询端点。"
---

# 连接与域名查询

## 连接

### GET /connections

普通请求返回当前连接快照：

```json
{"downloadTotal": 0, "uploadTotal": 0, "connections": [], "memory": 0}
```

`connections` 的每一项包含 `id`（十进制字符串）、`metadata`、`upload`、`download`、`start`、`chains`、`providerChains`、`rule` 与 `rulePayload` 等字段。`metadata` 包含网络、来源、目标、入站、进程与嗅探信息。

使用 WebSocket 时先立即发送一次快照，之后按 `interval` 查询参数（毫秒，默认 1000，最小 100）定时发送完整快照。

### DELETE /connections

关闭所有连接，返回 `204`。

### DELETE /connections/:id

关闭指定 id 的连接。id 无法解析时忽略，仍返回 `204`。

## 域名查询

### GET /dns/query

查询参数：`name`（域名）、`type`（记录类型，默认 `A`）。

返回 DNS 结果对象，包含 `Status`、`Question`、`TC`、`RD`、`RA`、`AD`、`CD`；有记录时还包含 `Answer`、`Authority`、`Additional`，每条记录为 `{name, type, TTL, data}`。查询类型非法时返回 `400`，其他失败返回 `500`。
