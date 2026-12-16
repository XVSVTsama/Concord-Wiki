# <span class="concord-new-title">通用配置别名与差异</span> <span class="concord-new-badge">✦ Concord 新增</span> {#general-aliases}

`[General]` 的键同 Surge，另有以下别名，别名与所指键含义相同。省略的键对应的配置列表保持不变。

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
real-ip = %INSERT% *.example.com
```

`%INSERT%` 的条目排在配置对应列表之前。

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
real-ip = %APPEND% *.example.com
```

`%APPEND%` 的条目排在配置对应列表之后。

### <span class="concord-new-title">无标记</span> {#no-marker}

```text
real-ip = *.example.com
```

未带标记的列表位于配置对应列表之后。

### <span class="concord-new-title">doh-server</span> {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
```

`doh-server` 同 `encrypted-dns-server`，条目进入 `dns.nameserver`。

#### <span class="concord-new-title">h3://…</span>

```text
doh-server = h3://dns.example.com/dns-query
```

`h3://…` 是 HTTP/3 的 DoH 服务器写法，进入 `dns.nameserver` 时是带 `h3=true` 的 `https` 条目。

#### <span class="concord-new-title">位置</span>

```text
doh-server = %INSERT% https://dns.example.com/dns-query
doh-server = %APPEND% https://dns.example.com/dns-query
```

标记决定条目在 `dns.nameserver` 中相对配置自身条目的位置。

### <span class="concord-new-title">doh3-server</span> {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` 同 `encrypted-dns-server`，条目进入 `dns.nameserver`。

#### <span class="concord-new-title">h3://…</span>

```text
doh3-server = h3://dns.example.com/dns-query
```

`h3://…` 写法进入 `dns.nameserver` 时是带 `h3=true` 的 `https` 条目。

### <span class="concord-new-title">doq-server</span> {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` 同 `encrypted-dns-server`，条目进入 `dns.nameserver`。

#### <span class="concord-new-title">quic://…</span>

```text
doq-server = quic://dns.example.com
```

`quic://…` 是 DNS over QUIC 服务器。

### <span class="concord-new-title">bypass-tun</span> {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` 同 `tun-excluded-routes`，条目进入 `tun.route-exclude-address`。单个 IP 按该主机一条路由计。

#### <span class="concord-new-title">位置</span>

```text
bypass-tun = %INSERT% 192.168.0.0/16
bypass-tun = %APPEND% 192.168.0.0/16
```

标记决定条目相对配置自身条目的位置，未带标记时排在之后。

### <span class="concord-new-title">include-tun</span> {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` 同 `tun-included-routes`，条目进入 `tun.route-address`。单个 IP 按该主机一条路由计。

#### <span class="concord-new-title">位置</span>

```text
include-tun = %INSERT% 10.0.0.0/8
include-tun = %APPEND% 10.0.0.0/8
```

条目排在配置对应列表之后，不分标记。

### <span class="concord-new-title">real-ip</span> {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` 同 `always-real-ip`，条目进入 `dns.fake-ip-filter`；命中的域名返回真实 IP。标记决定条目相对配置自身条目的位置，未带标记时排在之后。

### <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

`dns-server` 的值是明文 DNS 服务器列表。

#### <span class="concord-new-title">与加密 DNS 同给</span>

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

与加密 DNS （`encrypted-dns-server` 或其别名）同
时给出时，两者都在 `dns.nameserver` 中：未带标记时，
`dns-server` 的条目在加密 DNS 条目之前，两者都位于配置自身
条目之后。

#### <span class="concord-new-title">只给其一</span>

```text
dns-server = 223.5.5.5, system
```

只给其一时，`dns.nameserver` 中是该键的服务器。
