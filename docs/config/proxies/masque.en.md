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

[Common Fields](./index.md)

## private-key

Required; the ECDSA private key, base64-encoded.

## public-key

Required; the server's ECDSA public key, likewise base64-encoded.

## ip

The local IPv4 address used inside the tunnel. It can be written as CIDR with a prefix length or as a bare IP, e.g. `172.16.0.2/32`. In `quic`, `h3`, and `h2` modes, at least one of `ip` and `ipv6` must be set.

## ipv6

The local IPv6 address assigned inside the tunnel; the format can be CIDR or a single address, such as `fd00::2/128`.

## mtu

Tunnel MTU; default `1280`, allowed range 40 to 65535.

## udp

Whether to carry UDP; disabled by default.

## ip-stack

Parameters for the IP stack inside the tunnel.

### ip-stack.congestion-controller

Congestion control algorithm used for TCP traffic inside the tunnel; can be `cubic`, `reno`, or `bbr`, default `cubic`. If `bbr3` is specified, it actually runs as `cubic`.

## remote-dns-resolve

When enabled, destination domain names are resolved by the tunnel's `dns` list; disabled by default. If `dns` is empty, this option has no effect.

## dns

List of DNS servers used for remote resolution (string array); used when `remote-dns-resolve: true`.

UDP or TCP server addresses can be written directly; in `h3-l4proxy` mode, addresses must use the `tcp://` prefix. Any entry that is not a literal UDP/TCP server address fails to build the node.

## congestion-controller

Congestion control algorithm for the QUIC layer; can be `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, or `bbr_meta_v2`; Cubic is used when not configured.

## network

Can be set to `quic`, `h3` (CONNECT-IP over HTTP/3), `h2` (CONNECT-IP over HTTP/2 capsules), or `h3-l4proxy` (a Layer 4 proxy that forwards TCP only), default `quic`; any other value is treated as `quic`. The `quic`, `h3`, and `h2` modes all require at least one of `ip` or `ipv6`, while `h3-l4proxy` does not.

!!! note
    For the other modes to carry UDP, the common `udp` field must also be set to `true`.

## handshake-timeout

Maximum wait time for the handshake phase, in seconds; default `0`. When `0`, it is limited only by the outer connection's timeout.

## uri

The fixed URI used for CONNECT-IP requests, default `https://cloudflareaccess.com`; the value must be an `http` or `https` URI with a host name.

## sni

The SNI used in the TLS handshake. If not filled in, the default name for Cloudflare MASQUE is used according to the selected mode.

## skip-cert-verify

Whether to skip verification of the server certificate; disabled by default. When set to `true`, public-key pinning via `public-key` is also skipped; when set to `false`, the endpoint public key must pass pinning verification against `public-key`.

## bbr-profile

How aggressive BBR is; can be `standard`, `conservative`, or `aggressive`, default `standard`; it takes effect only when the congestion control is a BBR variant.

## cwnd

Initial BBR congestion window, counted in packets; default `32`.
