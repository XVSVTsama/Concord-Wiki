---
description: "外部控制 API 的运行配置端点：版本、运行配置读取与修改、Geo 更新与缓存清理。"
---

# 运行配置

## GET /version

返回版本信息：

| 字段 | 说明 |
|---|---|
| `meta` | 固定为 `true` |
| `version` | 版本号字符串，以 `v` 开头 |

## GET /configs

返回当前运行配置的 JSON 对象，包含端口、模式、日志等级、局域网设置、IPv6、TUN、嗅探与 Geo 更新等字段。

## PATCH /configs

局部修改运行配置，请求体为 JSON 对象，只应用给出的字段。可实时修改的字段：

`mode`、`log-level`、`ipv6`、`allow-lan`、`bind-address`、`lan-allowed-ips`、`lan-disallowed-ips`、`mixed-port`、`tcp-concurrent`、`find-process-mode`，以及 `tun` 中的 `enable`、`device`、`auto-route`。

请求中若出现不能这样修改的字段（`port`、`socks-port`、`redir-port`、`tproxy-port`、`tuic-server`、`ss-config`、`vmess-config`、`tcptun-config`、`udptun-config`、`skip-auth-prefixes`、`interface-name`、`sniffing`）且值非 `null`，整份请求返回 `400` 并在消息中列出这些字段，任何修改都不生效。未知字段忽略。成功返回 `204`。

## PUT /configs

重载配置。查询参数：

- `force=true`：采用新配置中的 `port`、`socks-port`、`mixed-port`、`redir-port`、`tproxy-port`、`allow-lan`、`bind-address`、`lan-allowed-ips`、`lan-disallowed-ips`、`skip-auth-prefixes`；不传时保留当前值。`ss-config`、`vmess-config`、`tuic-server` 的监听器总是跟随新配置。

请求体：

- `{"payload": "完整配置文本"}`：直接使用给出的配置。
- `{"path": "主目录内的绝对路径"}`：从主目录内的文件读取配置。

同时给出时 `payload` 优先；两者都为空时重读启动时的配置文件。新配置校验通过并安装后替换工作副本 `config.yaml`；工作副本无法写入时不会安装。成功返回 `204`，请求无效或配置失败返回 `400` 并带错误信息。

## POST /configs/geo

更新 Geo 数据库，依次处理 `MMDB`、`ASN`、`GEOSITE`。正在进行的同类更新会被等待；全部完成后返回 `204`。失败返回 `500`，消息说明失败、仍在更新或尚未开始的数据库。

## 缓存

| 端点 | 说明 |
|---|---|
| `POST /cache/fakeip/flush` | 清除 fake-ip 缓存；成功 `204`，失败 `400` 并带错误信息 |
| `POST /cache/dns/flush` | 清除 DNS 缓存；返回 `204` |
