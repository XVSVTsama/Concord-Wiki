---
description: "Concord MITM：hostname、hostname-disabled、skip-server-cert-verify、skip-server-cert-verify-hostname、client-source-address、auto-quic-block 与 h2。"
---

# hostname

## hostname {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "-ads.example.com"
    - "*.example.com"
```

指定需要解密的服务器名称，默认为空；未列入的 HTTPS 连接不会被解密。匹配按条目出现顺序进行，以第一条命中的条目为准，所以排除条目若写在范围更宽的条目之后，可能来不及生效。按目标地址匹配时，无端口的包含条目覆盖 80 与 443 端口；对 TCP/TLS 拦截按嗅探名或 ClientHello 的 SNI 匹配时，裸条目可匹配任意端口。

### `*.example.com, api.example.com` {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

主机名大小写不敏感，同一行还可以用逗号分隔多个条目。以 `<` 开头的令牌条目只描述主机类别，不能跟端口。

#### - {#hostname-exclude}

```yaml
- "-ads.example.com"
```

条目最前面加 `-`，表示把匹配到的主机从解密范围中排除。

#### :8443 {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

在主机名后追加 `:端口`，条目只对该端口生效；IPv6 地址需要用方括号包住。

#### &lt;ip-address&gt; {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` 匹配直接用 IP 地址连接且 TLS 握手没有服务器名称的服务器，加 `-` 则排除此类连接。

#### &lt;ipv4-address&gt; {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` 只匹配以 IPv4 地址直连且没有 SNI 名称的服务器，加 `-` 则排除。

#### &lt;ipv6-address&gt; {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` 只匹配以 IPv6 地址直连且没有 SNI 名称的服务器，加 `-` 则排除。

#### &lt;simple-hostname&gt; {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` 匹配不含点号的简单主机名（不是 IP 地址，也不是带域的主机名），加 `-` 则排除。

#### api.example.com. {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

解析条目时会去掉末尾的根点，所以两种写法匹配效果一致。

#### fd7a::1 {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

裸 IPv6 地址没有端口限制，对所有端口生效；限定端口使用方括号写法。

## hostname-disabled {#hostname-disabled}

用于从 `hostname` 列表中移除条目的列表，默认为空。

### 与 hostname 完全相同的条目 {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

凡是在 `hostname`（包括模块合并进来的条目）中以完全相同写法出现的条目都会被删去，不再参与匹配；这里的“相同”同时比较 `-` 排除标记、主机写法与端口限定。

### 写法不同的条目 {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

如果某个 `hostname` 条目只是匹配范围被覆盖、书写形式并不一致，它不会被移除，仍然照常生效。

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

是否跳过上游服务器证书校验。布尔值，默认 `false`；开启后连接上游 TLS 时不再验证对端证书。

## skip-server-cert-verify-hostname {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

按主机名单独豁免上游证书校验，默认为空，写法与 `hostname` 相同。只有当 `skip-server-cert-verify` 为 `false` 时，该列表才会决定哪些主机不校验证书。

## client-source-address {#client-source-address}

允许解密的客户端来源列表，默认为空。

### 空列表 {#client-source-address-empty}

```yaml
client-source-address: []
```

留空时范围是全部客户端。

### 来源地址与 CIDR {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

写入后只对命中的来源 IP 或 CIDR 解密；地址前加 `-` 表示排除，且排除优先于包含。

### TUN 来源 {#client-source-address-tun}

使用 TUN 入站时，本机应用发出的连接会以 TUN 地址作为来源；若这里只列了其他客户端地址，本机自身流量就不会被解密。

## auto-quic-block {#auto-quic-block}

```yaml
auto-quic-block: true
```

布尔值，默认 `true`；用来阻止命中主机通过 UDP 上的 QUIC 绕过解密。

### true {#auto-quic-block-true}

当 TLS 解密可用且来源满足 `client-source-address` 时，目标主机与端口命中 `hostname` 的新 UDP 流会被丢弃，促使客户端回退到可解密的 TCP/TLS。判断在 QUIC 嗅探流程结束后进行：嗅探出主机名时用该名称与目标端口匹配，否则用目标地址与端口匹配；它并不要求该流确实是 QUIC，命中目标的新 UDP 流都会被丢弃。

### 无端口的 hostname 条目 {#auto-quic-block-no-port}

`auto-quic-block` 使用普通 `hostname` 匹配规则，不采用嗅探名在端口上的放宽；因此不带端口的包含条目只覆盖 80 和 443 端口。

## h2 {#h2}

```yaml
h2: true
```

是否向客户端提供 HTTP/2，布尔值，默认 `false`。开启后客户端侧 TLS 可协商 `h2`；连接上游服务器时通常也会提供 HTTP/2，只有需要 HTTP 升级的请求会使用 HTTP/1.1。
