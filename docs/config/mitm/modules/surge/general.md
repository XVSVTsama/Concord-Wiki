# <span class="concord-new-title">`[General]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#general}

这一段包含 DNS 服务器、代理绕过、TUN 路由等网络设置键。
省略的键对应的配置列表保持不变。

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

键如下，值都是逗号分隔的列表：

| 键（值类型） | 说明 |
|---|---|
| `force-http-engine-hosts`（主机列表） | 命中的明文 HTTP 过 HTTP 引擎，TLS 不解密 |
| `dns-server`（DNS 服务器列表） | 明文 DNS 服务器 |
| `encrypted-dns-server`（DNS 服务器列表） | 加密 DNS 服务器 |
| `skip-proxy`（域名列表） | 代理绕过列表 |
| `tun-excluded-routes`（CIDR 列表） | 不进 TUN 的路由 |
| `tun-included-routes`（CIDR 列表） | 进 TUN 的路由 |
| `always-real-ip`（域名列表） | fake-ip 过滤列表，命中的域名返回真实 IP |

值首的标记与模块列表在配置对应列表中的位置：

| 标记 | 位置 |
|---|---|
| `%INSERT%` | 排在配置对应列表之前 |
| `%APPEND%` | 排在配置对应列表之后 |
| 不带标记 | 替换配置对应列表 |

`force-http-engine-hosts` 与 `tun-included-routes` 不分标记，
条目一律排在配置对应列表之后。
其余键同键多行时，后行的 `%INSERT%` 条目排在先行条目之前；
后行不带标记时，最终列表为后行条目。

`force-http-engine-hosts` 的主机语法同 `[MITM]` 的 `hostname`。
`tun-excluded-routes` 与 `tun-included-routes` 为 CIDR 或单个 IP。

`dns-server` 与 `encrypted-dns-server` 的每一项写法：

| 写法 | 说明 |
|---|---|
| `223.5.5.5`、`223.5.5.5:5353` | IP，可带端口 |
| `[fd7a::1]`、`[fd7a::1]:5353` | IPv6 用方括号，可带端口 |
| `system`、`syslib` | 系统 DNS |
| `udp://…`、`tcp://…`、`tls://…`、`https://…`、`http://…`、`quic://…`、`system://…`、`dhcp://…`、`rcode://…` | 对应方案的 URL |

两个键的落点：

- 两个都给时，最终 `dns.nameserver` 为 `encrypted-dns-server` 的服务器，
  `dns.default-nameserver` 中来自 `dns-server` 的项为明文 IP 与 `system`。
- 只给其一时，最终 `dns.nameserver` 为该键的服务器。
