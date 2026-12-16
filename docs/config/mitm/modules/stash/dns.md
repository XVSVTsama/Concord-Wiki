# <span class="concord-new-title">DNS 服务</span> <span class="concord-new-badge">✦ Concord 引入</span> {#dns}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

各键默认为空。

## <span class="concord-new-title">`1.1.1.1` / `system` / `tls://dns.example.com`</span> {#server-forms}

服务器写法同 Surge 的 `[General]`：

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - 1.1.1.1:5353
    - "[2606:4700:4700::1111]"
    - system
    - syslib
    - udp://1.1.1.1
    - tcp://1.1.1.1
    - tls://dns.example.com
    - https://dns.example.com/dns-query
    - http://dns.example.com/dns-query
    - quic://dns.example.com
    - system://
    - dhcp://
    - rcode://
    - h3://dns.example.com/dns-query
```

`system` / `syslib` 按 `system://` 计，`h3://` 开头的地址按带 `#h3=true` 的 `https` 地址计。

## <span class="concord-new-title">`#!append` / `#!replace`</span> {#list-order}

三个列表键（`nameserver`、`default-nameserver`、`fake-ip-filter`）与配置对应列表的前后顺序由键行尾注释标记决定，列表内顺序即写出的顺序：

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

无标记时本列表在前、配置对应列表在后；`#!append` 时配置对应列表在前、本列表在后；`#!replace` 时最终只有本列表。`nameserver-policy` 不带此标记语义。

## <span class="concord-new-field">nameserver</span> {#nameserver}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

类型：服务器列表或单值，省略时配置的 `dns.nameserver` 不变；落到配置的 `dns.nameserver`，顺序由键行标记决定，见上。

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

类型：服务器列表或单值，省略时配置的 `dns.default-nameserver` 不变；落到配置的 `dns.default-nameserver`，是解析其他 DNS 服务器域名时用的默认服务器列表，标记与顺序语义同 `nameserver`。

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

类型：列表或单值，每项一个域名模式，省略时配置的 `dns.fake-ip-filter` 不变；落到配置的 `dns.fake-ip-filter`，命中的域名不走 fake-ip，每项原样进入列表、写法同配置的条目，标记与顺序语义同 `nameserver`。

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

类型：映射，键为域名、值为服务器或服务器列表，省略时无域名级服务器条目并入；每项为该域名指定解析服务器并落到配置的 `dns.nameserver-policy`，值写单值与单项列表相同，[`hosts`](hosts.md#hosts) 中 `server:` 形式的值也落到同一处。
