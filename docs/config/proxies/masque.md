# MASQUE

```{.yaml linenums="1"}
proxies:
# masque
- name: "masque"
  type: masque
  server: server.com
  port: 443
  private-key: BASE64_ENCODED_PRIVATE_KEY
  public-key: BASE64_ENCODED_PUBLIC_KEY
  ip: 172.16.0.2/32
  ipv6: fd00::2/128
  mtu: 1280
  udp: true
  # ip-stack:
  #   congestion-controller: cubic
  # sni: example.com
  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy 发出连接
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # 强制 dns 远程解析，默认值为 false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在 remote-dns-resolve 为 true 时生效
  # congestion-controller: bbr
  # bbr-profile: standard # standard/conservative/aggressive，默认 standard
  # cwnd: 32
  # uri: https://cloudflareaccess.com
  # skip-cert-verify: false
  # handshake-timeout: 30

# masque-h3-l4proxy
- name: "masque-h3-l4proxy"
  type: masque
  server: server.com
  port: 443
  private-key: BASE64_ENCODED_PRIVATE_KEY
  public-key: BASE64_ENCODED_PUBLIC_KEY
  udp: false # l4proxy 模式仅支持 TCP
  # ip-stack:
  #   congestion-controller: cubic
  network: h3-l4proxy
  # remote-dns-resolve: true # 强制 dns 远程解析，默认值为 false
  # dns: [ tcp://1.1.1.1, tcp://1.0.0.1 ] # 仅在 remote-dns-resolve 为 true 时生效，l4 模式仅 TCP
  # congestion-controller: bbr
  # handshake-timeout: 30

# masque-h2
- name: "masque-h2"
  type: masque
  server: server.com
  port: 443
  private-key: BASE64_ENCODED_PRIVATE_KEY
  public-key: BASE64_ENCODED_PUBLIC_KEY
  ip: 172.16.0.2/32
  ipv6: fd00::2/128
  mtu: 1280
  udp: true
  # ip-stack:
  #   congestion-controller: cubic
  # sni: example.com
  network: h2
  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy 发出连接
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # 强制 dns 远程解析，默认值为 false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在 remote-dns-resolve 为 true 时生效
  # handshake-timeout: 30
```

[通用字段](./index.md)

## private-key

必填，ECDSA 私钥，使用 base64 编码。

## public-key

必填，服务端的 ECDSA 公钥，同样以 base64 编码。

## ip

本机在隧道中使用的 IPv4 地址，可写带前缀长度的 CIDR，也可只写 IP，例如 `172.16.0.2/32`。在 `quic`、`h3`、`h2` 模式下，`ip` 和 `ipv6` 至少要设置一个。

## ipv6

隧道内分配的本机 IPv6 地址，格式可为 CIDR 或单个地址，如 `fd00::2/128`。

## mtu

隧道 MTU，默认 `1280`，允许范围为 40 到 65535。

## udp

是否承载 UDP，默认不开启。

## ip-stack

隧道内 IP 协议栈的参数。

### ip-stack.congestion-controller

隧道内 TCP 流量使用的拥塞控制算法，可选 `cubic`、`reno`、`bbr`，默认 `cubic`；填写 `bbr3` 时实际按 `cubic` 执行。

## remote-dns-resolve

开启后，目标域名由隧道内的 `dns` 列表解析，默认关闭；若 `dns` 为空，本项不会发挥作用。

## dns

用于远程解析的 DNS 服务器列表（字符串数组），需在 `remote-dns-resolve: true` 时使用。

支持直接写 UDP 或 TCP 服务器地址；在 `h3-l4proxy` 模式下必须使用 `tcp://` 前缀的地址。任何不是字面 UDP/TCP 服务器地址的条目都会导致节点构建失败。

## congestion-controller

QUIC 层的拥塞控制算法，可取 `cubic`、`new_reno`、`bbr`、`bbr_meta_v1`、`bbr_meta_v2`；未配置时采用 Cubic。

## network

可设为 `quic`、`h3`（经由 HTTP/3 的 CONNECT-IP）、`h2`（经由 HTTP/2 capsule 的 CONNECT-IP）或 `h3-l4proxy`（只转发 TCP 的四层代理），默认 `quic`；其他取值一律按 `quic` 处理。`quic`、`h3`、`h2` 三种模式都要提供 `ip` 或 `ipv6` 中的至少一项，`h3-l4proxy` 则不需要。

!!! note
    其他模式若需传输 UDP，还须将通用字段 `udp` 设为 `true`。

## handshake-timeout

握手阶段的最长等待时间，单位为秒，默认 `0`；为 `0` 时只受外层连接超时限制。

## uri

CONNECT-IP 请求所使用的固定 URI，默认 `https://cloudflareaccess.com`；取值必须是带主机名的 `http` 或 `https` URI。

## sni

TLS 握手中的 SNI。未填写时，会根据所选模式采用 Cloudflare MASQUE 的默认名称。

## skip-cert-verify

是否跳过对服务端证书的验证，默认关闭。设为 `true` 时，`public-key` 的公钥固定校验也会一并跳过；设为 `false` 时，端点公钥必须通过 `public-key` 的固定校验。

## bbr-profile

BBR 的激进程度，可选 `standard`、`conservative`、`aggressive`，默认 `standard`；只有拥塞控制属于 BBR 系时才起作用。

## cwnd

BBR 初始拥塞窗口，按数据包数量计，默认 `32`。
