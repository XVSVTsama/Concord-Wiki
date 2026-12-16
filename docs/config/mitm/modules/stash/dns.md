# <span class="concord-new-title">DNS 服务与 Hosts</span> <span class="concord-new-badge">✦ Concord 新增</span> {#dns}

`dns` 含 DNS 服务器、fake-ip 过滤与域名对应的服务器；
`hosts` 是与 `dns` 并列的顶层键，见 [`hosts`](#hosts)：

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

服务器写法同 Surge 的 `[General]`：IP（可带端口，IPv6 用方括号）、
`system` / `syslib`，或 `udp`、`tcp`、`tls`、`https`、`http`、
`quic`、`system`、`dhcp`、`rcode` 方案的 URL；`h3://` 开头的
地址按带 `#h3=true` 的 `https` 地址计，`system` / `syslib`
按 `system://` 计。

各键默认为空。三个列表键（`nameserver`、`default-nameserver`、`fake-ip-filter`）的最终顺序由键行尾注释标记决定；`nameserver-policy` 不带此标记语义，其条目并入配置的 `nameserver-policy`。

## <span class="concord-new-title">`#!append`</span> {#append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

默认本列表在前、配置对应列表在后；`#!append` 时配置对应列表在前、本列表在后。标记写在键所在行的注释中，上例该列表排在配置的 `nameserver` 之后。

## <span class="concord-new-title">`#!replace`</span> {#replace}

```yaml
dns:
  nameserver: #!replace
    - 1.1.1.1
```

`#!replace` 时最终只有本列表。

## <span class="concord-new-field">nameserver</span> {#nameserver}

类型：服务器列表或单值。省略时：配置的 `dns.nameserver` 不变。

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

`nameserver` 落到配置的 `dns.nameserver`，与配置原列表的
前后顺序由键行标记决定，见上。列表内顺序即写出的顺序。

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

类型：服务器列表或单值。省略时：配置的 `dns.default-nameserver` 不变。

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

`default-nameserver` 落到配置的 `dns.default-nameserver`，
是解析其他 DNS 服务器域名时用的默认服务器列表；标记与
顺序语义同 `nameserver`。

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

类型：列表或单值，每项一个域名模式。省略时：配置的 `dns.fake-ip-filter` 不变。

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

`fake-ip-filter` 落到配置的 `dns.fake-ip-filter`：命中的
域名不走 fake-ip。标记与顺序语义同 `nameserver`；
每项原样进入列表，写法同配置的 `fake-ip-filter` 条目。

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

类型：映射，键为域名，值为服务器或服务器列表。省略时：无域名级服务器条目并入。

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

`nameserver-policy` 的每项为该域名指定解析服务器，落到
配置的 `dns.nameserver-policy`；值写单值与写单项列表相同。
[`hosts`](#hosts) 中 `server:` 形式的值也落到同一处。

## <span class="concord-new-field">hosts</span> {#hosts}

`hosts` 是域名到解析目标的映射，值写单个目标或目标列表：

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

类型：映射，键为域名（可带 `*` 等通配写法），值为目标或目标列表。省略时：配置的 `hosts` 不变。

### <span class="concord-new-title">`api.example.com: 203.0.113.10`</span> {#hosts-ip}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

该域名解析到这些目标，落到配置的 `hosts`；值可写 IP、别名域名或其列表，列表顺序即目标顺序。

### <span class="concord-new-title">`internal.example.com: server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

该域名的 `nameserver-policy`，服务器写法同 `dns`。

### <span class="concord-new-title">`internal.example.com: script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

由该 `dns` 脚本解析；`script:` 后是脚本名。

值写列表时，列表顺序即目标顺序。`server:` 与 `script:`
是值的前缀写法，写在单个值中，不与目标列表混写。
