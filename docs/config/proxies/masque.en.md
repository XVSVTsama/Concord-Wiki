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
  # identifier of an outbound proxy. When non-empty, the connection is made through the specified proxy
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # force remote DNS resolution; default false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # effective only when remote-dns-resolve is true
  # congestion-controller: bbr
  # bbr-profile: standard # standard/conservative/aggressive, default standard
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
  udp: false # l4proxy mode supports TCP only
  # ip-stack:
  #   congestion-controller: cubic
  network: h3-l4proxy
  # remote-dns-resolve: true # force remote DNS resolution; default false
  # dns: [ tls://1.1.1.1, tls://1.0.0.1 ] # effective only when remote-dns-resolve is true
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
  # identifier of an outbound proxy. When non-empty, the connection is made through the specified proxy
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # force remote DNS resolution; default false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # effective only when remote-dns-resolve is true
  # handshake-timeout: 30
```

## Obtaining a masque configuration

Generate one with the [usque](https://github.com/Diniboy1123/usque) tool.

[Common fields](./index.md)

## private-key

Required. Base64-encoded ECDSA private key.

## public-key

Required. Base64-encoded ECDSA public key (the server's public key).

!!! note
    Remove the PEM header/footer markers, such as `-----BEGIN PUBLIC KEY-----` and `-----END PUBLIC KEY-----`, and the PEM line breaks `\n`.

## ip

Local IPv4 address, in CIDR or bare IP form, e.g. `172.16.0.2/32`. In `quic`/`h2` mode, at least one of `ip` and `ipv6` must be set.

## ipv6

Local IPv6 address, in CIDR or bare IP form, e.g. `fd00::2/128`.

## mtu

Tunnel MTU. Default: `1280`. Range 40–65535.

## udp

Supports UDP. Disabled by default.

## ip-stack

IP stack configuration.

### ip-stack.congestion-controller

TCP congestion control algorithm inside the tunnel: `cubic`, `reno`, or `bbr`. Default: `cubic`. `bbr3` runs as `cubic`.

## remote-dns-resolve

When enabled, target domains are resolved through the `dns` servers inside the tunnel. Disabled by default.

## dns

DNS servers used for remote resolution (array of strings); effective when `remote-dns-resolve: true`.

Only literal UDP/TCP server addresses are accepted. In `h3-l4proxy` mode they must be `tcp://` addresses.

## congestion-controller

QUIC congestion control algorithm: `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, or `bbr_meta_v2`. If unset, the default Cubic is used.

## network

`quic` (CONNECT-IP over HTTP/3), `h2` (CONNECT-IP over HTTP/2 capsule), or `h3-l4proxy` (TCP-only L4 proxy). Default: `quic`.

!!! note
    `h3-l4proxy` mode supports TCP only; UDP in the other modes also requires the common field `udp: true`.

## handshake-timeout

Handshake timeout. Default: `0` seconds. `0` means only the outer connection timeout applies.

## uri

Fixed URI for the CONNECT-IP request. Default: `https://cloudflareaccess.com`. Must be an `http`/`https` URI with a hostname.

## sni

TLS SNI; if unset, the default Cloudflare MASQUE name for the mode is used.

## skip-cert-verify

Skips server certificate verification. Disabled by default. The endpoint public key is pinned and verified via `public-key`.

## bbr-profile

BBR aggressiveness: `standard`, `conservative`, or `aggressive`. Default: `standard`. Effective when congestion control is a BBR variant.

## cwnd

Initial BBR congestion window (in packets). Default: `32`.
