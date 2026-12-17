---
description: "Concord MITM：hostname、hostname-disabled、skip-server-cert-verify、skip-server-cert-verify-hostname、client-source-address、auto-quic-block 与 h2。"
---

# <span class="concord-new-title">hostname / hostname-disabled / skip-server-cert-verify / skip-server-cert-verify-hostname / client-source-address / auto-quic-block / h2</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">hostname</span> {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "-ads.example.com"
    - "*.example.com"
```

要解密的主机列表，默认为空。没写进来的 HTTPS 主机不会被解密。按列表顺序取首个匹配项；排除项放在宽规则后可能不会生效。

### <span class="concord-new-field">`*.example.com, api.example.com`</span> {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

仅大小写不同的写法等价。令牌条目不带端口。

#### <span class="concord-new-field">-</span> {#hostname-exclude}

```yaml
- "-ads.example.com"
```

排除。

#### <span class="concord-new-field">:8443</span> {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

限定到该端口。

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` 表示以 IP 地址直连、无 SNI 名称的服务器。

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` 表示以 IPv4 地址直连、无 SNI 名称的服务器。

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` 表示以 IPv6 地址直连、无 SNI 名称的服务器。

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` 表示不带点的名称。

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

与不带 `.` 等价。

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

不限定端口。

## <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

列表，默认为空。

### <span class="concord-new-field">与 hostname 完全相同的条目</span> {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

与 `hostname` 中完全相同的条目不再生效。相同包括 `-` 排除标记与端口。

### <span class="concord-new-field">写法不同的条目</span> {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

仅被这里的条目覆盖、写法不同的 `hostname` 条目仍生效。

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

布尔值，可选 `true/false`，默认 `false`。开启后不校验上游服务器证书。

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

列表，默认为空。当 `skip-server-cert-verify` 关闭时，这里单独列出免校验的主机。

## <span class="concord-new-field">client-source-address</span> {#client-source-address}

列表，默认为空。

### <span class="concord-new-field">空列表</span> {#client-source-address-empty}

```yaml
client-source-address: []
```

空列表表示全部客户端。

### <span class="concord-new-field">来源地址与 CIDR</span> {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

填了以后，只为这些来源地址或 CIDR 的客户端解密。

### <span class="concord-new-field">TUN 来源</span> {#client-source-address-tun}

在 TUN 下，本机应用的来源是 TUN 地址。只列其他客户端时，本机流量不会被解密。

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

```yaml
auto-quic-block: true
```

布尔值，默认 `true`。

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

TLS 可以解密、且来源符合 `client-source-address` 时，发往 `hostname` 命中主机与端口的新 UDP 流都会被丢弃。无论载荷是否为 QUIC，客户端改用可解密的 TCP/TLS。

### <span class="concord-new-field">无端口的 hostname 条目</span> {#auto-quic-block-no-port}

无端口的 `hostname` 条目只覆盖 80 与 443 端口。

## <span class="concord-new-field">h2</span> {#h2}

```yaml
h2: true
```

布尔值，可选 `true/false`，默认 `false`。开启后对客户端提供 HTTP/2；对服务器始终提供。
