# <span class="concord-new-title">通用设置</span> {#general}

`[General]` 保存 DNS、代理绕过和 Surge VIF 等全局设置。键名不区分大小写；未写出的键沿用配置原值。

```text
[General]
dns-server = 223.5.5.5, system
encrypted-dns-server = https://dns.example/dns-query
skip-proxy = localhost, *.local
always-real-ip = *.example.com
tun-excluded-routes = 192.168.0.0/16
tun-included-routes = 10.0.0.0/8
```

在模块中，列表值可用 `%INSERT%` 放到配置列表前、`%APPEND%` 放到配置列表后；不写标记时替换该列表。

## DNS
#dns

### `dns-server`

普通 DNS 服务器的逗号分隔列表，可写 IP、`IP:端口` 或 `system`。

```text
dns-server = 223.5.5.5, 223.5.5.5:5353, system
```

### `encrypted-dns-server`

加密 DNS URL 列表，支持 `https://`、`h3://`、`quic://`、`tls://` 和 `tcp://` 等形式。

```text
encrypted-dns-server = https://dns.example/dns-query
```

## 常用网络键
#network

| 键 | 作用 |
| --- | --- |
| `skip-proxy` | 指定域名或地址绕过系统代理设置；在 iOS 上由 VIF 接管 |
| `always-real-ip` | 对匹配的主机返回真实 IP，不返回 fake IP |
| `tun-excluded-routes` | 从 Surge VIF 排除 IPv4/IPv6 CIDR |
| `tun-included-routes` | 将指定 IPv4/IPv6 CIDR 加入 Surge VIF 路由 |
| `force-http-engine-hosts` | 让明文 HTTP 主机强制经过 HTTP 引擎；不解密 TLS |

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
force-http-engine-hosts = api.example.com:8080
```

`skip-proxy` 是系统代理绕过设置，不等同于让规则直接连接。`tun-included-routes` 与 `tun-excluded-routes` 只影响 VIF 流量。