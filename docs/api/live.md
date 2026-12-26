---
description: "外部控制 API 的日志、流量与内存实时流。"
---

# 实时信息

`/logs`、`/traffic` 与 `/memory` 是持续推送的端点，支持 GET 与 WebSocket：

- 普通 HTTP 请求返回分块响应，每行一个 JSON；
- WebSocket 每条文本消息一个 JSON。

## /logs

获取实时日志。

查询参数：

| 参数 | 说明 |
|---|---|
| `level` | `debug`、`info`、`warning`、`error`、`silent`，默认 `info`；非法值返回 `400` |
| `format` | 设为 `structured` 时输出结构化日志 |

标准模式字段：`type`（日志等级）与 `payload`（内容）。结构化模式字段：`time`（本地时间 `HH:MM:SS`）、`level`（`warning` 写作 `warn`）、`message` 与 `fields`。

## /traffic

获取实时流量，每秒推送一次：

| 字段 | 说明 |
|---|---|
| `up`、`down` | 当前上传与下载速率，字节/秒 |
| `upTotal`、`downTotal` | 累计上传与下载字节数 |

## /memory

获取实时内存占用，每秒推送一次：

| 字段 | 说明 |
|---|---|
| `inuse` | 当前内存使用量，字节 |
| `oslimit` | 固定为 `0` |
