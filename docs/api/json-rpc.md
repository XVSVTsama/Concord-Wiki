---
description: "Concord JSON-RPC 2.0 API：桌面子进程与 Android libconcord.so 的嵌入接口、core.hello、错误种类与方法清单。"
---

# <span class="concord-new-title">JSON-RPC 2.0 API</span> <span class="concord-new-badge">✦ Concord 新增</span> {#json-rpc-20-api}

应用在桌面端把 Concord 作为子进程运行，或在 Android 加载 `libconcord.so`，经 JSON-RPC 2.0 驱动。

范围包括配置、连接、流量、日志与 DNS 查询，带取消与实时流。

## <span class="concord-new-field">桌面子进程与 `libconcord.so`</span>

桌面端子进程从标准输入读取会话令牌，拨号连接宿主监听的套接字。

令牌一致后，双方在该连接上交换长度前缀的 JSON 帧：4 字节小端长度，后跟该长度的 JSON 消息，一条帧即一条 JSON-RPC 消息。

Android 端经 `libconcord.so` 的 C ABI 交换同样的消息。

单条消息上限 64 MiB（`maxMessage`），单条回复上限 1 GiB。

流事件批量上限 51200 字节（`maxBatchBytes`）。

## <span class="concord-new-field">`core.hello`</span>

每条连接的第一个调用必须是 `core.hello`，给出客户端支持的协议版本范围与自身信息。当前协议版本为 1。

回复给出协商的协议版本、服务端与平台信息、限额、可用方法清单、特性开关（`mitm`、`ech`、`systemStack`）与引擎状态。

`capabilities` 中声明 `debug` 可解锁带 debug 能力的构建上的调试方法。

```json
{"jsonrpc":"2.0","id":0,"method":"core.hello","params":{"protocol":{"min":1,"max":1},"client":{"name":"app","version":"1.0"}}}
```

## <span class="concord-new-field">`unary`、`stream`、`rpc`</span>

- `unary`（普通调用）：一条请求一条回复；
- `stream`（流）：先回订阅号与可选的快照，其后以通知推送事件批次，参数含 `sub`（订阅号）、`seq`（序号）、`data`（事件数组）；丢弃事件时带 `dropped` 计数，需要重新同步时带 `resync: true`；
- `rpc`：只有 `core.hello` 一个。

### `$/credit`、`$/cancel`

流的推送受信用（credit）控制：缺省信用 4，批量窗口 16 ms。

宿主以 `$/credit` 通知补充信用，以 `$/cancel` 通知按请求 id 取消进行中的调用。

被取消的调用以 `cancelled` 错误回复。

## <span class="concord-new-field">`data.kind`</span>

错误回复为 JSON-RPC 错误对象，`data.kind` 区分种类。

### `invalid_params` `-32602`

参数不合要求，带出错字段路径。

### `unsupported` `-32601`

方法或能力不受支持。

### `not_found` `-32010`

实体不存在。

### `rejected` `-32011`

请求被拒绝，带问题清单。

### `conflict` `-32012`

状态冲突。

### `cancelled` `-32014`

调用被取消。

### `timeout` `-32015`

调用超时。

### `unavailable` `-32016`

目标不可用。

### `payload_too_large` `-32017`

超过限额。

### `internal` `-32603`

内部错误。

## <span class="concord-new-field">81 个方法（`schema/api.json`）</span>

共 81 个方法，参数与结果类型见 `schema/api.json`。

其中流方法 10 个：`proxy.watch`、`delay.run`、`traffic.watch`、`connection.watch`、`dns.watch`、`log.watch`、`route.watch`、`events.watch`、`engine.state`、`mesh.watch`。

其余为 `unary`，`core.hello` 为 `rpc`。

### `core`

`core.hello`、`core.init`、`core.releaseMemory`、`core.stats`、`core.capabilities`、`core.setPressure`、`core.lastWarnings`

握手、初始化、统计、能力、内存压力与加载警告。

### `config`

`config.apply`、`config.patch`、`config.general`、`config.validate`、`config.decrypt`、`config.read`

应用、局部修改、读取与校验配置。

### `profile`

`profile.inspect`、`profile.outbounds`、`profile.build`、`profile.clearEffect`

检查与构建配置文本。

### `proxy`

`proxy.groups`、`proxy.watch`、`proxy.select`、`proxy.definition`、`proxy.states`

策略组与节点状态、选择。

### `delay`

`delay.test`、`delay.run`

延迟测试。

### `validate`

`validate.proxies`、`validate.filters`

校验节点与过滤器。

### `convert`

`convert.subscription`、`convert.encodeLinks`、`convert.decodeLinks`

订阅与分享链接转换。

### `provider`

`provider.list`、`provider.get`、`provider.update`、`provider.sideLoad`、`provider.healthCheck`

提供者列表、更新与健康检查。

### `rule`

`rule.list`

规则。

### `ruleSet`

`ruleSet.dump`、`ruleSet.compile`、`ruleSet.inspect`

规则集。

### `geo`

`geo.update`

更新 Geo 数据。

### `traffic`

`traffic.watch`、`traffic.reset`

流量。

### `usage`

`usage.take`、`usage.ack`、`usage.stop`

用量。

### `connection`

`connection.watch`、`connection.close`

连接观察与关闭。

### `network`

`network.reset`、`network.update`

网络变化通知。

### `dns`

`dns.clearCache`、`dns.flushFakeIp`、`dns.query`、`dns.watch`

DNS 缓存与查询。

### `log`

`log.watch`

日志流。

### `route`

`route.watch`

路由流。

### `events`

`events.watch`

事件流。

### `engine`

`engine.state`、`engine.start`、`engine.stop`

引擎启停。

### `tun`

`tun.start`、`tun.stop`

TUN 启停。

### `mesh`

`mesh.status`、`mesh.watch`、`mesh.setExitNode`、`mesh.logout`、`mesh.login`、`mesh.ping`

Tailscale 节点状态与操控。

### `probe`

`probe.outboundIp`、`probe.services`

出站 IP 与服务探测。

### `mitm`

`mitm.certificate`、`mitm.generateCertificate`、`mitm.validate`、`mitm.readModule`、`mitm.moduleStatus`、`mitm.fetchModule`、`mitm.issueCertificate`、`mitm.runScript`、`mitm.exchanges`、`mitm.query`、`mitm.exchange`、`mitm.body`

MITM 证书、模块、脚本与捕获记录；需 `mitm` 能力。

### `debug`

`debug.crash`

调试；需 `debug` 能力。
