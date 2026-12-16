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
  # dns: [ tls://1.1.1.1, tls://1.0.0.1 ] # 仅在 remote-dns-resolve 为 true 时生效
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

## 获取 masque 配置

使用 [usque](https://github.com/Diniboy1123/usque) 工具生成。

[通用字段](./index.md)

## private-key

必须，base64 编码的 ECDSA 私钥。

## public-key

必须，base64 编码的 ECDSA 公钥（服务器端公钥）。

!!! note
    注意去掉 PEM 格式中的头尾标识符，如 `-----BEGIN PUBLIC KEY-----` ， `-----END PUBLIC KEY-----` 和 PEM 格式中的换行符 `\n`。

## ip

本地 IPv4 地址，CIDR 或裸 IP 格式，如 `172.16.0.2/32`。`quic`/`h2` 模式下 `ip` 与 `ipv6` 至少填写一项。

## ipv6

本地 IPv6 地址，CIDR 或裸 IP 格式，如 `fd00::2/128`。

## mtu

隧道 MTU，默认 `1280`。取值范围 40–65535。

## udp

支持 UDP，默认关闭。

## ip-stack

IP 协议栈配置。

### ip-stack.congestion-controller

隧道内 TCP 拥塞控制算法，可选值 `cubic`/`reno`/`bbr`，默认 `cubic`。填 `bbr3` 时按 `cubic` 运行。

## remote-dns-resolve

启用后目标域名经隧道内的 `dns` 服务器解析，默认关闭。

## dns

远程解析使用的 DNS 服务器（字符串数组），`remote-dns-resolve: true` 时生效。

仅接受字面 UDP/TCP 服务器地址。`h3-l4proxy` 模式须为 `tcp://` 地址。

## congestion-controller

QUIC 拥塞控制算法，可选值 `cubic`/`new_reno`/`bbr`/`bbr_meta_v1`/`bbr_meta_v2`。不填时使用默认 Cubic。

## network

可选值 `quic`（CONNECT-IP over HTTP/3）/`h2`（CONNECT-IP over HTTP/2 capsule）/`h3-l4proxy`（仅 TCP 的 L4 代理），默认 `quic`。

!!! note
    `h3-l4proxy` 模式仅支持 TCP；其余模式的 UDP 需同时设置通用字段 `udp: true`。

## handshake-timeout

握手超时时间，默认 `0` 秒。`0` 表示仅使用外层连接超时。

## uri

CONNECT-IP 请求的固定 URI，默认 `https://cloudflareaccess.com`。须为带主机名的 `http`/`https` URI。

## sni

TLS SNI；不填时按模式使用 Cloudflare MASQUE 的默认名称。

## skip-cert-verify

跳过服务端证书验证，默认关闭。端点公钥由 `public-key` 固定校验。

## bbr-profile

BBR 激进程度，可选值 `standard`/`conservative`/`aggressive`，默认 `standard`。拥塞控制为 BBR 系时生效。

## cwnd

BBR 初始拥塞窗口（以数据包计），默认 `32`。
