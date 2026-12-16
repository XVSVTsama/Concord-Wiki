# <span class="concord-new-title">通用设置</span> <span class="concord-new-badge">✦ Concord 新增</span> {#general}

这一段包含 DNS 服务器、代理绕过、TUN 路由等网络设置键。

省略的键对应的配置列表保持不变。

键名不区分大小写，值都是逗号分隔的列表。

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
DNS-SERVER = 223.5.5.5, system
```

### <span class="concord-new-title">值首标记与位置</span>

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
DNS-SERVER = 223.5.5.5, system
```

值首的标记决定模块列表在配置对应列表中的位置。

不带标记时替换配置对应列表，如上例 `DNS-SERVER` 行。

例外键的值首标记不决定位置：

- `force-http-engine-hosts`
- `tun-included-routes`

### <span class="concord-new-title">同键多行</span>

```text
[General]
skip-proxy = %INSERT% a.example.com
skip-proxy = %INSERT% b.example.com
skip-proxy = %APPEND% c.example.com
skip-proxy = %APPEND% d.example.com
```

后行的 `%INSERT%` 条目排在先行条目之前。

后行的 `%APPEND%` 条目排在先行条目之后。

后行不带标记时，最终列表为后行条目，先行条目不再出现。

## <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

条目排在配置对应列表之前。

## <span class="concord-new-title">%APPEND%</span> {#append}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

条目排在配置对应列表之后。

## <span class="concord-new-title">force-http-engine-hosts</span> {#force-http-engine-hosts}

```text
[General]
force-http-engine-hosts = *.example.com, -ads.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com, api.example.com:8080
```

主机列表，主机语法同配置的 `hostname`（[MITM](../../index.md#hostname-语法)）。

主机语法含 `*`、`?` 通配、`-` 排除与 `:端口` 后缀。

### <span class="concord-new-title">命中</span>

命中的明文 HTTP 过 HTTP 引擎，TLS 不解密。

与 `[MITM]` 的 `hostname` 是两个独立列表。

### <span class="concord-new-title">省略</span>

省略时没有主机因此过 HTTP 引擎。

### <span class="concord-new-title">标记与多行</span>

```text
[General]
force-http-engine-hosts = *.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com
```

值首的 `%INSERT%`、`%APPEND%` 不改变位置。

条目按行序累积，同键多行的条目全部保留。

## <span class="concord-new-title">dns-server</span> {#dns-server}

```text
[General]
dns-server = 223.5.5.5, system
```

DNS 服务器列表。

### <span class="concord-new-title">条目写法</span>

```text
[General]
dns-server = 223.5.5.5
dns-server = 223.5.5.5:5353
dns-server = [fd7a::1]
dns-server = [fd7a::1]:5353
dns-server = system, syslib
dns-server = udp://…, tcp://…, tls://…, https://…, http://…, quic://…, system://…, dhcp://…, rcode://…
```

IP 可带端口。IPv6 用方括号，可带端口。

`system`、`syslib` 为系统 DNS。其余为对应方案的 URL。

### <span class="concord-new-title">只给本键</span>

```text
[General]
dns-server = %INSERT% 223.5.5.5
dns-server = %APPEND% 223.5.5.5
dns-server = 223.5.5.5
```

只给本键时，条目按值首标记落入配置 `dns.nameserver`。

`%INSERT%` 排在配置列表之前，`%APPEND%` 排在其后。

不带标记时替换配置列表。

### <span class="concord-new-title">省略</span>

省略时 `dns.nameserver` 与 `dns.default-nameserver` 均保持不变。

### <span class="concord-new-title">与 `encrypted-dns-server` 同时给出</span>

```text
[General]
dns-server = 223.5.5.5, system, https://dns.example.com/dns-query
encrypted-dns-server = https://dns.example.com/dns-query
```

最终 `dns.nameserver` 为 `encrypted-dns-server` 的服务器。

本键条目中的明文 IP 与 `system` 落入 `dns.default-nameserver`。

标记决定其相对配置 `dns.default-nameserver` 的位置。

URL 形式的条目不进入该列表。

## <span class="concord-new-title">encrypted-dns-server</span> {#encrypted-dns-server}

```text
[General]
encrypted-dns-server = https://dns.example.com/dns-query
```

DNS 服务器列表，每一项的写法与 [`dns-server`](#dns-server) 相同。

### <span class="concord-new-title">位置</span>

```text
[General]
encrypted-dns-server = %INSERT% https://dns.example.com/dns-query
encrypted-dns-server = %APPEND% https://dns.example.com/dns-query
encrypted-dns-server = https://dns.example.com/dns-query
```

条目按值首标记落入配置 `dns.nameserver`。

`%INSERT%` 排在配置列表之前，`%APPEND%` 排在其后。

不带标记时替换配置列表。

### <span class="concord-new-title">省略</span>

省略时 `dns.nameserver` 保持不变。

### <span class="concord-new-title">与 `dns-server` 同时给出</span>

`dns.nameserver` 为本键的服务器。

`dns-server` 的明文 IP 与 `system` 条目落入 `dns.default-nameserver`。

## <span class="concord-new-title">skip-proxy</span> {#skip-proxy}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

域名列表，为代理绕过列表的条目。

### <span class="concord-new-title">位置</span>

```text
[General]
skip-proxy = %INSERT% localhost, *.local
skip-proxy = %APPEND% *.example.com
skip-proxy = localhost, *.local
```

条目按值首标记排在配置代理绕过列表之前或之后。

不带标记时替换该列表。

### <span class="concord-new-title">省略</span>

省略时配置代理绕过列表保持不变。

### <span class="concord-new-title">与 `always-real-ip`</span>

本键与 `always-real-ip` 是两个独立列表。

本键决定绕过代理的域名，`always-real-ip` 决定返回真实 IP 的域名。

## <span class="concord-new-title">tun-excluded-routes</span> {#tun-excluded-routes}

```text
[General]
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

CIDR 列表，每一项为 CIDR 或单个 IP。

单个 IP 按该地址的主机路由计。

### <span class="concord-new-title">位置</span>

```text
[General]
tun-excluded-routes = %INSERT% 192.168.0.0/16
tun-excluded-routes = %APPEND% 192.168.0.0/16
tun-excluded-routes = 192.168.0.0/16
```

条目落入配置 `tun.route-exclude-address`。

条目按值首标记排在配置列表之前或之后，不带标记时替换配置列表。

### <span class="concord-new-title">省略</span>

省略时 `tun.route-exclude-address` 保持不变。

### <span class="concord-new-title">与 `tun-included-routes` 同时给出</span>

两键条目分别进入各自的配置列表。

## <span class="concord-new-title">tun-included-routes</span> {#tun-included-routes}

```text
[General]
tun-included-routes = 192.168.1.100/32
tun-included-routes = %APPEND% 192.168.2.10
```

CIDR 列表，每一项为 CIDR 或单个 IP。

单个 IP 按该地址的主机路由计。

### <span class="concord-new-title">位置与多行</span>

条目排在配置 `tun.route-address` 之后。

值首的 `%INSERT%`、`%APPEND%` 不改变位置。

同键多行的条目按行序累积。

### <span class="concord-new-title">省略</span>

省略时 `tun.route-address` 保持不变。

## <span class="concord-new-title">always-real-ip</span> {#always-real-ip}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

域名列表，条目落入配置 `dns.fake-ip-filter`。

命中的域名返回真实 IP。

### <span class="concord-new-title">位置</span>

```text
[General]
always-real-ip = %INSERT% *.example.com
always-real-ip = %APPEND% *.example.com
always-real-ip = *.example.com
```

条目按值首标记排在配置 `dns.fake-ip-filter` 之前或之后。

不带标记时替换配置列表。

### <span class="concord-new-title">省略</span>

省略时 `dns.fake-ip-filter` 保持不变。

### <span class="concord-new-title">范围</span>

本键只决定 fake-ip 过滤，不改变 `dns.nameserver` 的服务器。
