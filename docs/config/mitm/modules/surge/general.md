# <span class="concord-new-title">通用设置</span> <span class="concord-new-badge">✦ Concord 引入</span> {#general}

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
DNS-SERVER = 223.5.5.5, system
```

DNS 服务器、代理绕过、TUN 路由等网络设置键。

键名不区分大小写。

省略的键对应的配置列表保持不变。

值首标记决定模块列表在配置对应列表中的位置：`%INSERT%` 在前，`%APPEND%` 在后，不带标记时替换。

例外：`force-http-engine-hosts`、`tun-included-routes`。

同键多行时，后行的 `%INSERT%` 条目排在先行之前，`%APPEND%` 条目排在先行之后，不带标记时最终列表为后行条目。

## <span class="concord-new-title">%INSERT%</span> {#insert}

```text
skip-proxy = %INSERT% localhost, *.local
```

条目排在配置对应列表之前。

## <span class="concord-new-title">%APPEND%</span> {#append}

```text
always-real-ip = %APPEND% *.example.com
```

条目排在配置对应列表之后。

## <span class="concord-new-title">force-http-engine-hosts</span> {#force-http-engine-hosts}

```text
force-http-engine-hosts = *.example.com, -ads.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com, api.example.com:8080
```

主机列表（主机语法同配置的 `hostname`，[MITM](../../hostname.md#hostname-语法)，与 `[MITM]` 的 `hostname` 为两个独立列表）；命中的明文 HTTP 过 HTTP 引擎、TLS 不解密，值首标记不改变位置，条目按行序累积，省略时没有主机因此过 HTTP 引擎。

## <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5
dns-server = 223.5.5.5:5353
dns-server = [fd7a::1]:5353
dns-server = system, syslib
dns-server = udp://…, tcp://…, tls://…, https://…, http://…, quic://…, system://…, dhcp://…, rcode://…
```

DNS 服务器列表：`system`、`syslib` 为系统 DNS，其余为对应方案的 URL。

只给本键时，条目按值首标记落入配置 `dns.nameserver`。

与 `encrypted-dns-server` 同时给出时，`dns.nameserver` 为后者的服务器。

本键的明文 IP 与 `system` 条目按标记落入 `dns.default-nameserver`；URL 形式的条目不进入该列表。

省略时两个列表均保持不变。

## <span class="concord-new-title">encrypted-dns-server</span> {#encrypted-dns-server}

```text
encrypted-dns-server = https://dns.example.com/dns-query
```

DNS 服务器列表，每一项的写法与 [`dns-server`](#dns-server) 相同，条目按值首标记落入配置 `dns.nameserver`。

## <span class="concord-new-title">skip-proxy</span> {#skip-proxy}

```text
skip-proxy = %INSERT% localhost, *.local
```

域名列表，为代理绕过列表的条目，与 `always-real-ip` 为两个独立列表。

## <span class="concord-new-title">tun-excluded-routes</span> {#tun-excluded-routes}

```text
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

CIDR 列表（每一项为 CIDR 或单个 IP，单个 IP 按主机路由计），条目落入配置 `tun.route-exclude-address`。

## <span class="concord-new-title">tun-included-routes</span> {#tun-included-routes}

```text
tun-included-routes = 192.168.1.100/32
tun-included-routes = %APPEND% 192.168.2.10
```

CIDR 列表（每一项为 CIDR 或单个 IP，单个 IP 按主机路由计），条目排在配置 `tun.route-address` 之后，值首标记不改变位置，同键多行按行序累积。

## <span class="concord-new-title">always-real-ip</span> {#always-real-ip}

```text
always-real-ip = %APPEND% *.example.com
```

域名列表，条目落入配置 `dns.fake-ip-filter`，命中的域名返回真实 IP，只决定 fake-ip 过滤、不改变 `dns.nameserver` 的服务器。
