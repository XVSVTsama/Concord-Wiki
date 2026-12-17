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

未声明的键不覆盖现有配置。

## <span class="concord-new-title">`1.1.1.1` / `system` / `tls://dns.example.com`</span> {#server-forms}

服务器地址支持系统 DNS、UDP、TCP、TLS、HTTPS、HTTP/3、QUIC、DHCP 与本地响应码：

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
    - dhcp://eth0
    - rcode://success
    - h3://dns.example.com/dns-query
```

`system` 使用系统 DNS；DoH3 使用 HTTPS 地址并在末尾加 `#h3=true`（YAML 中请加引号）。`rcode://<code>` 直接返回 DNS 响应码，可用于 `nameserver-policy` 拦截域名。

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

类型：服务器列表或单值，省略时配置的 `dns.default-nameserver` 不变；落到配置的 `dns.default-nameserver`，是解析其他 DNS 服务器域名时用的默认服务器列表。最终列表不能为空，每项须为纯 IP，`system` 可作为例外；标记与顺序语义同 `nameserver`。

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

类型：列表或单值，每项一个域名匹配项，省略时配置的 `dns.fake-ip-filter` 不变；落到配置的 `dns.fake-ip-filter`，每项原样进入列表，标记与顺序语义同 `nameserver`。条目可写 `geosite:`、`rule-set:` 前缀，逗号分隔的值会展开为多个条目。命中后的地址类型取决于现有 `fake-ip-filter-mode`：blacklist 使用 real-IP，whitelist 使用 fake-IP，rule 由规则动作决定；本模块只修改列表，不设置 mode。

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

类型：映射，键可写精确域名、通配域名、`geosite:` 或 `rule-set:`；值为一个 DNS 服务器或服务器列表。多个服务器会并发查询并采用最先成功的结果；同一键可用逗号列出多个集合。
