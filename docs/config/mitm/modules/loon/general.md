# <span class="concord-new-title">通用配置别名与差异</span> <span class="concord-new-badge">✦ Concord 引入</span> {#general-aliases}

插件中的 `[General]` 条目用于追加 Loon 的通用配置。Concord 还为部分 Loon 字段提供统一配置别名，并按下列标记决定列表插入位置；没有出现的字段保持当前配置不变。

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
doh-server = h3://dns.example.com/dns-query
```

`doh-server` 同 `encrypted-dns-server`，条目进入 `dns.nameserver`；`h3://…` 是 HTTP/3 的 DoH 服务器写法，进入时是带 `h3=true` 的 `https` 条目。

### <span class="concord-new-title">doh3-server</span> {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` 同 `doh-server`，条目进入 `dns.nameserver`。

### <span class="concord-new-title">doq-server</span> {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` 同 `encrypted-dns-server`，条目进入 `dns.nameserver`；`quic://…` 是 DNS over QUIC 服务器。

### <span class="concord-new-title">bypass-tun</span> {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` 同 `tun-excluded-routes`，条目进入 `tun.route-exclude-address`，单个 IP 按该主机一条路由计。

### <span class="concord-new-title">include-tun</span> {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` 同 `tun-included-routes`，条目进入 `tun.route-address`，单个 IP 按该主机一条路由计；条目排在配置对应列表之后，不分标记。

### <span class="concord-new-title">real-ip</span> {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` 同 `always-real-ip`，条目进入 `dns.fake-ip-filter`，命中的域名返回真实 IP。

### <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

`dns-server` 的值是明文 DNS 服务器列表；与加密 DNS（`encrypted-dns-server` 或其别名）同时给出时两者都在 `dns.nameserver` 中，未带标记时 `dns-server` 的条目在加密 DNS 条目之前、两者都位于配置自身条目之后，只给其一时 `dns.nameserver` 中是该键的服务器。
