# 通用设置 {#general}

`[General]` 段承载 DNS、系统代理绕过和 Surge VIF 等全局项。键名大小写均可识别，模块中没有出现的键继续沿用配置里的现有值。

```text
[General]
dns-server = 223.5.5.5, system
encrypted-dns-server = https://dns.example/dns-query
skip-proxy = localhost, *.local
always-real-ip = *.example.com
tun-excluded-routes = 192.168.0.0/16
tun-included-routes = 10.0.0.0/8
```

模块里的列表值可以加 `%INSERT%` 前缀插到配置列表前面，或加 `%APPEND%` 前缀接在配置列表后面；都不写时，该列表由模块内容整体替换。`force-http-engine-hosts` 和 `tun-included-routes` 不遵循这套位置规则：前缀不会改变摆放位置，值只按书写顺序不断累积。

## DNS {#dns}

### `dns-server`

以逗号分隔的一组普通 DNS 服务器，条目语法和 `encrypted-dns-server` 一致。可填 IP 地址、`IP:端口`，也可以直接写 `system`/`syslib` 或 `udp://`、`tcp://`、`tls://`、`https://`、`http://`、`quic://`、`dhcp://`、`rcode://`、`h3://` 这类带协议的地址；协议地址在 `://` 后必须还有内容。系统的 DNS 只写裸 `system` 或 `syslib`，读取时会转换为 `system://`。

```text
dns-server = 223.5.5.5, 223.5.5.5:5353, system, https://dns.example/dns-query
```

如果模块只声明了这一项，这些服务器会按 `%INSERT%`/`%APPEND%` 标记并入配置的 `dns.nameserver`。两项同时出现时，`dns.nameserver` 的内容全部来自 `encrypted-dns-server`；而 `dns-server` 中纯 IP 以及 `system`/`syslib` 形式的条目前往配置的 `dns.default-nameserver`，URL 写法会被排除在外。没有写出的列表保持原样。

### `encrypted-dns-server`

一组加密 DNS 地址，语法仍与 `dns-server` 相同；常用 `https://`、`h3://`、`quic://`、`tls://`、`tcp://` 等协议。

```text
encrypted-dns-server = https://dns.example/dns-query
```

当模块里还写了 `dns-server` 时，最终 `dns.nameserver` 仅采用本项列出的服务器。

## 常用网络键 {#network}

| 键 | 作用 |
| --- | --- |
| `skip-proxy` | 声明不经过系统代理的域名、地址或 CIDR，结果写入 `bypass-domain` |
| `always-real-ip` | 对命中的主机返回真实地址而非 fake IP，结果写入 `dns.fake-ip-filter` |
| `tun-excluded-routes` | 把 IPv4/IPv6 CIDR 从路由中剔除，结果写入 `route-exclude-address` |
| `tun-included-routes` | 把指定 IPv4/IPv6 CIDR 纳入路由，结果写入 `route-address` |
| `force-http-engine-hosts` | 解析出的主机写入模块视图的 `force-http-hostname`，交由宿主查看和决定，核心运行时并不直接使用 |

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
force-http-engine-hosts = api.example.com:8080
```

`skip-proxy` 只配置系统代理的绕过名单，并不等于把流量交给直连策略。`tun-included-routes`、`tun-excluded-routes` 的作用范围也仅限 VIF 流量。
