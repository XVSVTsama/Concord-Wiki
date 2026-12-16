---
description: "Concord API：JSON-RPC 2.0 嵌入接口、Clash REST API 与 concord 命令行。"
---

# API

Concord 提供三组控制接口：

- **JSON-RPC 2.0 API**：供宿主应用嵌入驱动，方法与类型由 `schema/api.json` 描述；
- **Clash REST API**：由配置的 `external-controller` 与 `secret` 提供，供面板连接；
- **命令行**：`concord run` 独立运行，`concord -t` 校验配置。

## <span class="concord-new-field">JSON-RPC 2.0 API</span> <span class="concord-new-badge">✦ Concord 新增</span> {#json-rpc-20-api}

应用在桌面端把 Concord 作为子进程运行，或在 Android 加载 `libconcord.so`，
经 JSON-RPC 2.0 驱动：配置、连接、流量、日志与 DNS 查询，带取消与实时流。

### <span class="concord-new-field">连接与传输</span>

桌面端子进程从标准输入读取会话令牌，拨号连接宿主监听的套接字。
双方证明持有同一令牌后，在该连接上交换长度前缀的 JSON 帧：
4 字节小端长度，后跟该长度的 JSON 消息，一条帧即一条 JSON-RPC 消息。
Android 端经 `libconcord.so` 的 C ABI 交换同样的消息。

单条消息上限 64 MiB（`maxMessage`），单条回复上限 1 GiB。
流事件批量上限 51200 字节（`maxBatchBytes`）。

### <span class="concord-new-field">握手</span>

每条连接的第一个调用必须是 `core.hello`，给出客户端支持的协议版本范围与自身信息。
当前协议版本为 1。回复给出协商的协议版本、服务端与平台信息、限额、
可用方法清单、特性开关（`mitm`、`ech`、`systemStack`）与引擎状态。
`capabilities` 中声明 `debug` 可解锁带 debug 能力的构建上的调试方法。

```json
{"jsonrpc":"2.0","id":0,"method":"core.hello","params":{"protocol":{"min":1,"max":1},"client":{"name":"app","version":"1.0"}}}
```

### <span class="concord-new-field">调用、流与取消</span>

方法分三类。普通调用（unary）一条请求一条回复。
流（stream）先回订阅号与可选的快照，其后以通知推送事件批次。
参数含 `sub`（订阅号）、`seq`（序号）、`data`（事件数组）。
丢弃事件时带 `dropped` 计数，需要重新同步时带 `resync: true`。
RPC 类（rpc）由 RPC 层自身应答，只有 `core.hello` 一个。

流的推送受信用（credit）控制：缺省信用 4，批量窗口 16 ms。
宿主以 `$/credit` 通知补充信用，以 `$/cancel` 通知按请求 id 取消进行中的调用。
被取消的调用以 `cancelled` 错误回复。

错误回复为 JSON-RPC 错误对象，`data.kind` 区分种类：

| `kind` | `code` | 说明 |
| --- | --- | --- |
| `invalid_params` | -32602 | 参数不合要求，带出错字段路径 |
| `unsupported` | -32601 | 方法或能力不受支持 |
| `not_found` | -32010 | 实体不存在 |
| `rejected` | -32011 | 请求被拒绝，带问题清单 |
| `conflict` | -32012 | 状态冲突 |
| `cancelled` | -32014 | 调用被取消 |
| `timeout` | -32015 | 调用超时 |
| `unavailable` | -32016 | 目标不可用 |
| `payload_too_large` | -32017 | 超过限额 |
| `internal` | -32603 | 内部错误 |

### <span class="concord-new-field">方法组</span>

共 81 个方法，按组列出。参数与结果类型见 `schema/api.json`。
其中流方法 10 个：`proxy.watch`、`delay.run`、`traffic.watch`、`connection.watch`、
`dns.watch`、`log.watch`、`route.watch`、`events.watch`、`engine.state`、`mesh.watch`；
其余为普通调用，`core.hello` 为 RPC 类。

| 组 | 方法 | 用途 |
| --- | --- | --- |
| `core` | `hello`、`init`、`releaseMemory`、`stats`、`capabilities`、`setPressure`、`lastWarnings` | 握手、初始化、统计、能力、内存压力与加载警告 |
| `config` | `apply`、`patch`、`general`、`validate`、`decrypt`、`read` | 应用、局部修改、读取与校验配置 |
| `profile` | `inspect`、`outbounds`、`build`、`clearEffect` | 检查与构建配置文本 |
| `proxy` | `groups`、`watch`、`select`、`definition`、`states` | 策略组与节点状态、选择 |
| `delay` | `test`、`run` | 延迟测试 |
| `validate` | `proxies`、`filters` | 校验节点与过滤器 |
| `convert` | `subscription`、`encodeLinks`、`decodeLinks` | 订阅与分享链接转换 |
| `provider` | `list`、`get`、`update`、`sideLoad`、`healthCheck` | 提供者列表、更新与健康检查 |
| `rule` / `ruleSet` | `rule.list`；`ruleSet.dump`、`ruleSet.compile`、`ruleSet.inspect` | 规则与规则集 |
| `geo` | `update` | 更新 Geo 数据 |
| `traffic` / `usage` | `traffic.watch`、`traffic.reset`；`usage.take`、`usage.ack`、`usage.stop` | 流量与用量 |
| `connection` | `watch`、`close` | 连接观察与关闭 |
| `network` | `reset`、`update` | 网络变化通知 |
| `dns` | `clearCache`、`flushFakeIp`、`query`、`watch` | DNS 缓存与查询 |
| `log` / `route` / `events` | `log.watch`、`route.watch`、`events.watch` | 日志、路由与事件流 |
| `engine` / `tun` | `engine.state`、`engine.start`、`engine.stop`；`tun.start`、`tun.stop` | 引擎与 TUN 启停 |
| `mesh` | `status`、`watch`、`setExitNode`、`logout`、`login`、`ping` | Tailscale 节点状态与操控 |
| `probe` | `outboundIp`、`services` | 出站 IP 与服务探测 |
| `mitm` | `certificate`、`generateCertificate`、`validate`、`readModule`、`moduleStatus`、`fetchModule`、`issueCertificate`、`runScript`、`exchanges`、`query`、`exchange`、`body` | MITM 证书、模块、脚本与捕获记录；需 `mitm` 能力 |
| `debug` | `crash` | 调试；需 `debug` 能力 |

## Clash REST API

配置的 `external-controller`（监听地址）与 `secret` 提供 Clash REST 与 WebSocket API。
metacubexd、zashboard、yacd 等面板按连接其他 Clash 核心的方式连接。
请求以 `Authorization: Bearer <secret>` 鉴权，`secret` 为空时不鉴权。
WebSocket 连接也可把 secret 放在查询参数 `token` 中。支持 CORS，见 `external-controller-cors`。

独立运行（`concord run`）时两者从配置读取。嵌入宿主时由宿主设置，
配置中的值被忽略，并在加载报告中以 `info` 指出。

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
secret: "your-secret"
```

主要端点：

| 端点 | 说明 |
| --- | --- |
| `GET /` | `{"hello":"concord"}` |
| `GET /version` | 版本，带 `meta: true` |
| `GET /traffic`、`GET /memory`、`GET /logs` | 流量、内存与日志流 |
| `GET /configs`、`PUT /configs`、`PATCH /configs` | 读取、替换与局部修改配置 |
| `POST /configs/geo` | 更新 Geo 数据（MMDB、ASN、GEOSITE），全部完成后回答 |
| `GET /proxies`、`GET /proxies/:name`、`PUT /proxies/:name`、`DELETE /proxies/:name`、`GET /proxies/:name/delay` | 节点与策略组、选择与延迟测试 |
| `GET /group`、`GET /group/:name`、`GET /group/:name/delay` | 策略组列表、单个策略组与组内延迟测试 |
| `GET /rules`、`PATCH /rules/disable` | 规则列表与禁用 |
| `GET /connections`、`DELETE /connections`、`DELETE /connections/:id` | 连接列表与关闭 |
| `GET /providers/proxies`、`GET /providers/proxies/:name`、`PUT /providers/proxies/:name`、`GET /providers/proxies/:name/healthcheck` | 代理提供者查看、更新与健康检查 |
| `GET /providers/proxies/:name/:proxy`、`GET /providers/proxies/:name/:proxy/healthcheck` | 提供者内节点查看与延迟测试；`:name` 可为 `default` |
| `GET /providers/rules`、`PUT /providers/rules/:name` | 规则提供者列表与更新 |
| `POST /cache/fakeip/flush`、`POST /cache/dns/flush` | 清空 fake-ip 与 DNS 缓存 |
| `GET /dns/query` | DNS 查询 |

`PATCH /configs` 可实时修改：`mode`、`log-level`、`ipv6`、`allow-lan`、`bind-address`、
`lan-allowed-ips`、`lan-disallowed-ips`、`mixed-port`、`tcp-concurrent`、
`find-process-mode`。独立运行时还可修改 `tun` 的 `enable`、`device`、`auto-route`
（`tun.stack` 忽略）。
`port`、`socks-port`、`redir-port`、`tproxy-port`、`tuic-server`、`ss-config`、
`vmess-config`、`tcptun-config`、`udptun-config`、`skip-auth-prefixes`、
`interface-name`、`sniffing` 不能这样改：请求中出现时整单以 400 拒绝，并指出设置名。
其他未知设置忽略。

`PUT /configs` 的正文可带 `path`（只接受主目录内的文件）或 `payload`（配置全文），
两者都空时重读启动时的配置。嵌入宿主时拒绝，配置由宿主重载。
新配置安装后替换工作副本 `config.yaml`，该文件写不了时不安装。

`/restart`、`/upgrade`、`/debug`、`/storage`、`/ui` 不提供服务，回答 501。

## 命令行

```sh
concord run -c config.yaml
concord -t -c config.yaml
```

### concord run

加载配置，打开配置声明的监听（`mixed-port`、`port`、`socks-port`、`redir-port`、
`tproxy-port`、`tun`、`listeners`、`tunnels`、`ss-config`、`vmess-config`），
按配置的 `log-level` 向标准错误输出日志。

Ctrl-C 或 SIGTERM 停止。macOS 与 Linux 上 SIGHUP 重新读取配置。
校验失败的配置不替换正在运行的配置，错误记入日志。
声明协议服务监听的配置以同一命令作为服务器运行，没有单独的服务器模式。

| 选项 | 说明 |
| --- | --- |
| `-c`、`-f`、`--config <文件>` | 要运行的配置；缺省为主目录下的 `config.yaml` |
| `-d`、`--directory <目录>` | 主目录；缺省 `~/.config/concord` |
| `--memory-watchdog` | 开启进程内存看门狗 |
| `--memory-limit <字节>` | 以进程内存上限开启看门狗 |
| `--memory-safety-margin <字节>` | 看门狗的安全余量 |
| `--memory-report-only` | 只记录内存压力，不关闭连接 |
| `-h`、`--help` | 打印帮助 |

主目录存放工作副本 `config.yaml`、提供者缓存与 Geo 数据。
工作副本每次启动与重载时以 `-c` 文件替换，编辑 `-c` 文件而非副本。

### concord -t

只加载不运行，打印应用该配置会报告的内容（JSON）。
`-c`/`--config <文件>` 必填（不接受 `-f`）。`--android` 按 Android 构建的加载方式校验。
加载成功打印 `{"warnings": [{"level", "code", "path", "message"}]}`，状态码 0。
`level` 为 `warning` 表示改变行为的问题，`info` 为其余。
关于某个配置键的条目另带 `key`（DNS 上游带其序号）；
关于某个节点或监听的条目另带 `subject`（`{"kind", "name"}`）。
加载失败打印 `{"error": "..."}`，并以状态码 1 退出。

MITM 开启时，读不懂的 MITM 行逐行跳过并报告（`mitm_line`，带配置行号）。
jq 与 cron 表达式、脚本及其引用的文件在该段应用时校验。
