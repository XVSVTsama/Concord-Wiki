---
description: "Common fields for Concord outbound proxies: shared node options and entry points to each protocol page (Shadowsocks, VMess, VLESS, Trojan, Hysteria2, WireGuard and more)."
---

# Common Fields

Proxy nodes, given as an array. This page covers the common fields; protocol-specific fields are on the respective protocol pages. Where a protocol page states otherwise, it takes precedence.

```{.yaml linenums="1"}
proxies:
- name: "ss"
  type: ss
  server: server
  port: 443
  cipher: aes-128-gcm
  password: "password"
  ip-version: ipv4
  udp: true
  interface-name: eth0
  routing-mark: 1234
  tfo: false
  mptcp: false
  dialer-proxy: ss1
  smux:
    enabled: true
    protocol: smux
    max-connections: 4
    min-streams: 4
    max-streams: 0
    statistic: false
    only-tcp: false
    padding: true
    brutal-opts:
      enabled: true
      up: 50
      down: 100
```

## Node Types {#节点类型}

### `direct`

[Direct connection](./direct.md)

### `reject`

Reject the connection; see [Built-in Outbounds](./built-in.md)

### `dns`

[DNS outbound](./dns.md)

### `rematch`

[Re-match rules](./rematch.md)

### `ss`

[Shadowsocks](./ss.md)

### `ssr`

[ShadowsocksR](./ssr.md)

### `vmess`

[VMess](./vmess.md)

### `vless`

[VLESS](./vless.md)

### `trojan`

[Trojan](./trojan.md)

### `anytls`

[AnyTLS](./anytls.md)

### `snell`

[Snell](./snell.md)

### `mieru`

[mieru](./mieru.md)

### `hysteria`

[Hysteria](./hysteria.md)

### `hysteria2`

[Hysteria2](./hysteria2.md)

### `tuic`

[TUIC](./tuic.md)

### `shadowquic`

[ShadowQUIC](./shadowquic.md)

### `wireguard`

[WireGuard](./wg.md)

### `masque`

[MASQUE](./masque.md)

### `openvpn`

[OpenVPN](./openvpn.md)

### `ssh`

[SSH](./ssh.md)

### `socks5`

[SOCKS5](./socks.md)

### `http`

[HTTP](./http.md)

### `naive`

[NaiveProxy](./naive.md)

### `gost-relay`

[Gost relay](./gost-relay.md)

For TLS-related fields, see [TLS Configuration](./tls.md); for the `network` transport layer fields, see [Transport Layer Configuration](./transport.md).

## name

Required. The proxy name; it must be unique.

## type

Required. The proxy node type; see above for the values.

## server

The proxy node server (domain name or IP). Required for every protocol except `direct`, `reject`, `dns`, and `rematch`.

When `wireguard` uses the `peers` form, fill it in within each peer instead.

## port

The proxy node port. Required for every protocol except `direct`, `reject`, `dns`, and `rematch`.

`hysteria` and `hysteria2` may use a `ports` port-hopping range instead, and `mieru` may use `port-range`. When `wireguard` uses the `peers` form, fill it in within each peer instead.

## ip-version

The IP version used for outbound connections. When the node server is a domain name, it affects the IP version used to resolve its address.

Possible values: `dual`/`ipv4`/`ipv6`/`ipv4-prefer`/`ipv6-prefer`. Default: `dual`.

* `ipv4`: use IPv4 only
* `ipv6`: use IPv6 only
* `ipv4-prefer`: prefer IPv4. For TCP, resolve dual-stack and connect concurrently, preferring IPv4; for UDP, resolve dual-stack and take the first IPv4 address
* `ipv6-prefer`: prefer IPv6. For TCP, resolve dual-stack and connect concurrently, preferring IPv6; for UDP, resolve dual-stack and take the first IPv6 address

## udp

Whether UDP is allowed through the proxy. Disabled by default.

UDP is enabled by default for `direct`, `hysteria`, `hysteria2`, `tuic`, `shadowquic`, and `openvpn`, so there is no need to set it.



## interface-name

Specifies the outbound interface the node is bound to; connections are initiated from this interface. Effective on Linux, Android, macOS, iOS and Windows, and bound only for global unicast destinations.

## routing-mark

The routing mark attached when the node initiates a connection. Effective on Linux and Android only and ignored elsewhere; set only for global unicast destinations.

## tfo

Enables TCP Fast Open, effective on Linux, Android, macOS and iOS and not on Windows. Applies to TCP connections only; disabled by default.

## mptcp

Enables Multipath TCP, effective on Linux only (not Android); elsewhere plain TCP is used. Applies to TCP connections only; disabled by default.

## dialer-proxy

Specifies that the current node establishes its network connection through `dialer-proxy`. The value is the `name` of a [proxy group](../proxy-groups/index.md) or an outbound proxy; see [dialer-proxy](./dialer-proxy.md) for usage.

## smux

sing-mux multiplexing. Every outbound type except `rematch` can be wrapped by `smux`; the underlying connections are opened over that outbound's TCP connection.

### smux.enabled

Enables multiplexing. Disabled by default.

### smux.protocol

The multiplexing protocol. Possible values: `smux`/`yamux`/`h2mux`. Default: `h2mux`.

### smux.max-connections

The maximum number of underlying connections. When non-zero, this cap together with `min-streams` decides whether a new connection is opened, and `max-streams` does not take part.

### smux.min-streams

The minimum number of multiplexed streams in a connection before a new connection is opened. When both `max-connections` and `max-streams` are `0`, `min-streams` serves as the per-connection stream cap; when all three are `0`, the cap is `8`.

### smux.max-streams

The per-connection stream cap. It does not take part when `max-connections` is non-zero; when `max-connections` is `0`, it takes precedence over `min-streams`.

### smux.statistic

Parsed only; it changes neither connection nor statistics behavior. Disabled by default.

### smux.only-tcp

Allows TCP only. When enabled, smux does not apply to UDP, and UDP uses the node's own UDP transport. Disabled by default.

### smux.padding

Enables padding. Disabled by default.

### smux.brutal-opts

TCP Brutal settings.

#### smux.brutal-opts.enabled

Enables TCP Brutal congestion-control negotiation; the server controls the sending rate accordingly. Disabled by default.

#### smux.brutal-opts.up/down

Upload and download bandwidth, in Mbps by default.
