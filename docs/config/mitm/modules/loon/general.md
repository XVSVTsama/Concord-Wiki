# 通用配置别名与差异 {#general-aliases}

`[General]` 只处理本页列出的网络类键，把它们折算成配置里的 DNS、路由或 fake-ip 设置；没有出现的键保持配置原值。合并到配置列表时，`%INSERT%` 和 `%APPEND%` 决定条目放在前面还是后面，Loon 下不带标记的列表默认追加到配置自身条目之后。

### %INSERT% {#insert}

```text
real-ip = %INSERT% *.example.com
```

去掉 `%INSERT%` 标记后，条目插入配置对应列表的开头，位置在配置原有条目之前。

### %APPEND% {#append}

```text
real-ip = %APPEND% *.example.com
```

带 `%APPEND%` 的条目排在配置对应列表的末尾。

### 无标记 {#no-marker}

```text
real-ip = *.example.com
```

Loon 列表不写标记时同样按追加处理，条目位于配置自身条目之后。

### doh-server {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
doh-server = h3://dns.example.com/dns-query
```

`doh-server` 与 `encrypted-dns-server` 同义，条目进入 `dns.nameserver`。`h3://` 表示使用 HTTP/3 的 DoH 服务器，写入配置时转换为带 `h3=true` 参数的 `https://` 项。

### doh3-server {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` 也归入加密 DNS，作用与 `doh-server` 相同，条目进入 `dns.nameserver`。

### doq-server {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` 与 `encrypted-dns-server` 等效，接受 `quic://…` 形式的 DNS over QUIC 服务器地址，并写入 `dns.nameserver`。

### bypass-tun {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` 是 `tun-excluded-routes` 的别名，条目写入 `tun.route-exclude-address`；只写单个地址时会补成该主机的 /32 或 /128 路由。

### include-tun {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` 对应 `tun-included-routes`，条目加入 `tun.route-address`，单个 IP 同样补全为 /32 或 /128。该键的条目总在配置列表之后，标记不影响位置。

### real-ip {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` 同 `always-real-ip`，条目写入 `dns.fake-ip-filter`；命中的域名返回真实 IP，不使用 fake-ip 地址。

### dns-server {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

`dns-server` 的值是逗号分隔的 DNS 服务器列表，项可以是 IP 地址、`system`/`syslib`，也可以带 `udp://`、`tls://`、`https://` 等协议前缀；`h3://` 同样会转换为带 `h3=true` 的 `https://` 项。

与加密 DNS（`encrypted-dns-server` 及其别名 `doh-server`、`doh3-server`、`doq-server`）同时出现时，两者合并进 `dns.nameserver`：没有标记的情况下先放本键的条目、再放加密 DNS 的条目，且都在配置原有条目之后；只写其中一者时，`dns.nameserver` 只追加该键的服务器。
