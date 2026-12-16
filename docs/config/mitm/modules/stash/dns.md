# <span class="concord-new-title">dns</span> <span class="concord-new-badge">✦ Concord 新增</span> {#dns}

`dns` 含 DNS 服务器、fake-ip 过滤与域名对应的服务器：

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `nameserver` | 服务器列表或单值 | 空 | DNS 服务器 |
| `default-nameserver` | 服务器列表或单值 | 空 | 默认 DNS 服务器 |
| `fake-ip-filter` | 列表或单值 | 空 | fake-ip 过滤列表 |
| `nameserver-policy` | 映射 | 空 | 域名到服务器或服务器列表 |

服务器写法同 Surge 的 `[General]`：IP（可带端口，IPv6 用方括号）、
`system` / `syslib`，或 `udp`、`tcp`、`tls`、`https`、`http`、
`quic`、`system`、`dhcp`、`rcode` 方案的 URL。

三个列表键（`nameserver`、`default-nameserver`、`fake-ip-filter`）
的最终顺序：默认本列表在前、配置对应列表在后；键行尾注释
标记 `#!append` 时配置对应列表在前、本列表在后；
`#!replace` 时最终只有本列表。上例的 `nameserver` 排在
配置的 `nameserver` 之后。

## hosts {#hosts}

`hosts` 是域名到解析目标的映射，值写单个目标或目标列表：

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

| 值 | 说明 |
|---|---|
| IP 或别名域名，可写列表 | 该域名解析到这些目标 |
| `server:<DNS 服务器>` | 该域名的 `nameserver-policy`，服务器写法同 `dns` |
| `script:<脚本名>` | 由该 `dns` 脚本解析 |
