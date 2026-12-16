---
description: "Concord Clash REST API：external-controller、secret 与各端点。"
---

# Clash REST API

## `external-controller` 与 `secret`

配置的 `external-controller`（监听地址）与 `secret` 提供 Clash REST 与 WebSocket API。

面板包括 metacubexd、zashboard、yacd 等。

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
secret: "your-secret"
```

请求以 `Authorization: Bearer <secret>` 鉴权，`secret` 为空时不鉴权。

WebSocket 连接也可把 secret 放在查询参数 `token` 中。

支持 CORS，见 `external-controller-cors`。

独立运行（`concord run`）时两者从配置读取。

嵌入宿主时由宿主设置，配置中的值被忽略，并在加载报告中以 `info` 指出。

## `GET /`

`{"hello":"concord"}`。

## `GET /version`

版本，带 `meta: true`。

## `GET /traffic`、`GET /memory`、`GET /logs`

流量、内存与日志流。

## `GET /configs`、`PUT /configs`、`PATCH /configs`

读取、替换与局部修改配置。

## `POST /configs/geo`

更新 Geo 数据（MMDB、ASN、GEOSITE），全部完成后回答。

## `GET /proxies`、`GET /proxies/:name`、`PUT /proxies/:name`、`DELETE /proxies/:name`、`GET /proxies/:name/delay`

节点与策略组、选择与延迟测试。

## `GET /group`、`GET /group/:name`、`GET /group/:name/delay`

策略组列表、单个策略组与组内延迟测试。

## `GET /rules`、`PATCH /rules/disable`

规则列表与禁用。

## `GET /connections`、`DELETE /connections`、`DELETE /connections/:id`

连接列表与关闭。

## `GET /providers/proxies`、`GET /providers/proxies/:name`、`PUT /providers/proxies/:name`、`GET /providers/proxies/:name/healthcheck`

代理提供者查看、更新与健康检查。

## `GET /providers/proxies/:name/:proxy`、`GET /providers/proxies/:name/:proxy/healthcheck`

提供者内节点查看与延迟测试；`:name` 可为 `default`。

## `GET /providers/rules`、`PUT /providers/rules/:name`

规则提供者列表与更新。

## `POST /cache/fakeip/flush`、`POST /cache/dns/flush`

清空 fake-ip 与 DNS 缓存。

## `GET /dns/query`

DNS 查询。

## `PATCH /configs` 字段

可实时修改：`mode`、`log-level`、`ipv6`、`allow-lan`、`bind-address`、`lan-allowed-ips`、`lan-disallowed-ips`、`mixed-port`、`tcp-concurrent`、`find-process-mode`。

独立运行时还可修改 `tun` 的 `enable`、`device`、`auto-route`（`tun.stack` 忽略）。

不可这样修改：`port`、`socks-port`、`redir-port`、`tproxy-port`、`tuic-server`、`ss-config`、`vmess-config`、`tcptun-config`、`udptun-config`、`skip-auth-prefixes`、`interface-name`、`sniffing`。请求中出现时整单以 400 拒绝，并指出设置名。

其他未知设置忽略。

## `PUT /configs` 正文

正文可带 `path`（只接受主目录内的文件）或 `payload`（配置全文），两者都空时重读启动时的配置。

嵌入宿主时拒绝，配置由宿主重载。

新配置安装后替换工作副本 `config.yaml`，该文件写不了时不安装。

## `/restart`、`/upgrade`、`/debug`、`/storage`、`/ui`

以上路径不提供服务，回答 501。
