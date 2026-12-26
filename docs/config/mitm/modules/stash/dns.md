# DNS 服务 {#dns}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

模块只处理下面的 `nameserver`、`default-nameserver`、`fake-ip-filter` 与 `nameserver-policy`；其余键会被忽略，未声明的键也不会改动现有配置。

## 服务器地址 {#server-forms}

服务器地址支持裸 IPv4/IPv6（IPv4 可带端口，IPv6 带端口时用方括号）、`system`、`syslib`、带协议前缀的各种传输方式，以及 `h3://` 和本地响应码写法：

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

除 `h3://` 外，带协议的写法要求 `://` 后的内容非空且不含空白。裸写 `system` 或 `syslib` 会被规范化为 `system://`。`dhcp://` 在运行时按系统 DNS 处理，不会启动 DHCP 客户端，也不绑定指定接口。`h3://` 会转换为 `https://...`：没有片段时追加 `#h3=true`，已有片段时追加 `&h3=true`。`rcode://<code>` 直接返回对应的 DNS 响应码，可在 `nameserver-policy` 中用来拦截域名。

## 列表顺序 {#list-order}

`nameserver`、`default-nameserver`、`fake-ip-filter` 这三个列表键通过键所在行末尾的 `#!replace` / `#!append` 注释决定与目标配置列表的拼接顺序；列表内部元素的书写顺序保持不变：

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

没有标记时，本列表排在配置原有列表之前；标 `#!append` 时排在原有列表之后；标 `#!replace` 时最终只保留本列表。`nameserver-policy` 不参与这种列表拼接。

## nameserver {#nameserver}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

类型：DNS 服务器列表，也可以写单个服务器；省略时目标配置的 `dns.nameserver` 保持不变。这些值会写入 `dns.nameserver`，与原有列表的先后关系由键行标记决定，见上。

## default-nameserver {#default-nameserver}

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

类型：服务器列表或单值；省略时目标配置的 `dns.default-nameserver` 保持不变。它写入 `dns.default-nameserver`，是解析其他 DNS 服务器域名时使用的默认服务器列表。最终列表不能为空，每项必须是纯 IP，`system` 是例外；键行标记的效果与 `nameserver` 相同。

## fake-ip-filter {#fake-ip-filter}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

类型：列表或单值，每项是一条域名匹配项；省略时目标配置的 `dns.fake-ip-filter` 保持不变。条目会原样进入 `dns.fake-ip-filter`，键行标记与顺序规则和 `nameserver` 相同。条目可使用 `geosite:` 或 `rule-set:` 前缀，前缀后可用逗号分隔多个名称；普通条目按域名模式解析。命中后的处理取决于现有 `fake-ip-filter-mode`：`blacklist` 使用 real-IP，`whitelist` 使用 fake-IP，`rule` 则由条目中的规则动作决定。本模块只修改列表，不会设置模式。

## nameserver-policy {#nameserver-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

类型：映射，键可以写精确域名、通配域名、`geosite:` 或 `rule-set:`，值是一个 DNS 服务器或服务器列表。一个键对应多个服务器时会并发查询，并采用最先可用的应答；同一个键中也可以用逗号并列多个名称。
