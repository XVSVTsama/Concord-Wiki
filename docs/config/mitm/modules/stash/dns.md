# <span class="concord-new-title">DNS 服务与 Hosts</span> <span class="concord-new-badge">✦ Concord 新增</span> {#dns}

## <span class="concord-new-title">`dns`</span> {#dns-key}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

`dns` 含 DNS 服务器、fake-ip 过滤与域名对应的服务器。

## <span class="concord-new-title">`hosts`</span> {#hosts-key}

```yaml
hosts:
  api.example.com: 203.0.113.10
```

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

## <span class="concord-new-title">服务器写法</span> {#server-forms}

服务器写法同 Surge 的 `[General]`。

### <span class="concord-new-title">IP</span> {#server-ip}

```yaml
dns:
  nameserver:
    - 1.1.1.1
```

服务器可写 IP。

### <span class="concord-new-title">IP 与端口</span> {#server-ip-port}

```yaml
dns:
  nameserver:
    - 1.1.1.1:5353
```

IP 可带端口。

### <span class="concord-new-title">IPv6</span> {#server-ipv6}

```yaml
dns:
  nameserver:
    - "[2606:4700:4700::1111]"
```

IPv6 用方括号。

### <span class="concord-new-title">`system` / `syslib`</span> {#server-system}

```yaml
dns:
  nameserver:
    - system
    - syslib
```

`system` / `syslib` 按 `system://` 计。

### <span class="concord-new-title">`udp://`</span> {#server-udp}

```yaml
dns:
  nameserver:
    - udp://1.1.1.1
```

服务器可写 `udp` 方案的 URL。

### <span class="concord-new-title">`tcp://`</span> {#server-tcp}

```yaml
dns:
  nameserver:
    - tcp://1.1.1.1
```

服务器可写 `tcp` 方案的 URL。

### <span class="concord-new-title">`tls://`</span> {#server-tls}

```yaml
dns:
  nameserver:
    - tls://dns.example.com
```

服务器可写 `tls` 方案的 URL。

### <span class="concord-new-title">`https://`</span> {#server-https}

```yaml
dns:
  nameserver:
    - https://dns.example.com/dns-query
```

服务器可写 `https` 方案的 URL。

### <span class="concord-new-title">`http://`</span> {#server-http}

```yaml
dns:
  nameserver:
    - http://dns.example.com/dns-query
```

服务器可写 `http` 方案的 URL。

### <span class="concord-new-title">`quic://`</span> {#server-quic}

```yaml
dns:
  nameserver:
    - quic://dns.example.com
```

服务器可写 `quic` 方案的 URL。

### <span class="concord-new-title">`system://`</span> {#server-system-url}

```yaml
dns:
  nameserver:
    - system://
```

服务器可写 `system` 方案的 URL。

### <span class="concord-new-title">`dhcp://`</span> {#server-dhcp}

```yaml
dns:
  nameserver:
    - dhcp://
```

服务器可写 `dhcp` 方案的 URL。

### <span class="concord-new-title">`rcode://`</span> {#server-rcode}

```yaml
dns:
  nameserver:
    - rcode://
```

服务器可写 `rcode` 方案的 URL。

### <span class="concord-new-title">`h3://`</span> {#server-h3}

```yaml
dns:
  nameserver:
    - h3://dns.example.com/dns-query
```

`h3://` 开头的地址按带 `#h3=true` 的 `https` 地址计。

各键默认为空。

## <span class="concord-new-title">列表顺序</span> {#list-order}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  default-nameserver:
    - 223.5.5.5
  fake-ip-filter:
    - "*.example.com"
```

三个列表键的最终顺序由键行尾注释标记决定。顺序形态见下三节。

### <span class="concord-new-title">`nameserver-policy`</span> {#list-order-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
```

`nameserver-policy` 不带此标记语义。其条目并入配置的 `nameserver-policy`。

## <span class="concord-new-title">`#!append`</span> {#append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

### <span class="concord-new-title">无标记</span> {#order-default}

```yaml
dns:
  nameserver:
    - 1.1.1.1
```

默认本列表在前、配置对应列表在后。

### <span class="concord-new-title">`#!append` 的顺序</span> {#order-append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

`#!append` 时配置对应列表在前、本列表在后。标记写在键所在行的注释中，上例该列表排在配置的 `nameserver` 之后。

## <span class="concord-new-title">`#!replace`</span> {#replace}

```yaml
dns:
  nameserver: #!replace
    - 1.1.1.1
```

### <span class="concord-new-title">`#!replace` 的顺序</span> {#order-replace}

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

`nameserver` 落到配置的 `dns.nameserver`，与配置原列表的前后顺序由键行标记决定，见上。

### <span class="concord-new-title">列表内顺序</span> {#nameserver-inner-order}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

列表内顺序即写出的顺序。

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

类型：服务器列表或单值。省略时：配置的 `dns.default-nameserver` 不变。

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

`default-nameserver` 落到配置的 `dns.default-nameserver`，是解析其他 DNS 服务器域名时用的默认服务器列表。

### <span class="concord-new-title">标记与顺序</span> {#default-nameserver-order}

```yaml
dns:
  default-nameserver: #!append
    - 223.5.5.5
```

标记与顺序语义同 `nameserver`。

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

类型：列表或单值，每项一个域名模式。省略时：配置的 `dns.fake-ip-filter` 不变。

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

`fake-ip-filter` 落到配置的 `dns.fake-ip-filter`：命中的域名不走 fake-ip。

### <span class="concord-new-title">标记与顺序</span> {#fake-ip-filter-order}

```yaml
dns:
  fake-ip-filter: #!append
    - "*.example.com"
```

标记与顺序语义同 `nameserver`。

### <span class="concord-new-title">每项的写法</span> {#fake-ip-filter-entry}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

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

`nameserver-policy` 的每项为该域名指定解析服务器，落到配置的 `dns.nameserver-policy`。

### <span class="concord-new-title">单值与单项列表</span> {#nameserver-policy-single}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
```

值写单值与写单项列表相同。

### <span class="concord-new-title">`hosts` 的 `server:`</span> {#nameserver-policy-hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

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

该域名解析到这些目标，落到配置的 `hosts`。

#### <span class="concord-new-title">IP、别名域名与列表</span> {#hosts-target-forms}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

值可写 IP、别名域名或其列表。列表顺序即目标顺序。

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

### <span class="concord-new-title">列表顺序</span> {#hosts-list-order}

```yaml
hosts:
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

值写列表时，列表顺序即目标顺序。

### <span class="concord-new-title">`server:` / `script:` 前缀</span> {#hosts-prefix-forms}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

`server:` 与 `script:` 是值的前缀写法，写在单个值中，不与目标列表混写。