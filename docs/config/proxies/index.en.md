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

| `type` | Description |
|---|---|
| `direct` | [Direct connection](./direct.md) |
| `reject` | Reject the connection; see [Built-in Outbounds](./built-in.md) |
| `dns` | [DNS outbound](./dns.md) |
| `rematch` | [Re-match rules](./rematch.md) |
| `ss` | [Shadowsocks](./ss.md) |
| `ssr` | [ShadowsocksR](./ssr.md) |
| `vmess` | [VMess](./vmess.md) |
| `vless` | [VLESS](./vless.md) |
| `trojan` | [Trojan](./trojan.md) |
| `anytls` | [AnyTLS](./anytls.md) |
| `snell` | [Snell](./snell.md) |
| `mieru` | [mieru](./mieru.md) |
| `hysteria` | [Hysteria](./hysteria.md) |
| `hysteria2` | [Hysteria2](./hysteria2.md) |
| `tuic` | [TUIC](./tuic.md) |
| `shadowquic` | [ShadowQUIC](./shadowquic.md) |
| `wireguard` | [WireGuard](./wg.md) |
| `masque` | [MASQUE](./masque.md) |
| `openvpn` | [OpenVPN](./openvpn.md) |
| `ssh` | [SSH](./ssh.md) |
| `socks5` | [SOCKS5](./socks.md) |
| `http` | [HTTP](./http.md) |
| `naive` | [NaiveProxy](./naive.md) |
| `gost-relay` | [Gost relay](./gost-relay.md) |

For TLS-related fields, see [TLS Configuration](./tls.md); for the `network` transport layer fields, see [Transport Layer Configuration](./transport.md).

## name

Required. The proxy name; it must be unique.

## type

Required. The proxy node type; see the table above for the values.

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

`http` and `ssh` support TCP only.

## interface-name

Specifies the outbound interface the node is bound to; connections are initiated from this interface.

## routing-mark

The routing mark attached when the node initiates a connection.

## tfo

Enables TCP Fast Open. Applies to TCP connections only; disabled by default. Setting it has no effect on Windows.

## mptcp

Enables Multipath TCP. Applies to TCP connections only; disabled by default.

## dialer-proxy

Specifies that the current node establishes its network connection through `dialer-proxy`. The value is the `name` of a [proxy group](../proxy-groups/index.md) or an outbound proxy; see [dialer-proxy](./dialer-proxy.md) for usage.

## smux

sing-mux multiplexing, limited to protocols that use TCP transport.

### smux.enabled

Enables multiplexing. Disabled by default.

### smux.protocol

The multiplexing protocol. Possible values: `smux`/`yamux`/`h2mux`. Default: `h2mux`.

### smux.max-connections

The maximum number of underlying connections.

Conflicts with `max-streams`; choose one of the two.

### smux.min-streams

The minimum number of multiplexed streams in a connection before a new connection is opened.

Conflicts with `max-streams`.

### smux.max-streams

The maximum number of multiplexed streams in a connection before a new connection is opened.

Conflicts with `max-connections` and `min-streams`.

### smux.statistic

Shows the underlying connections in the dashboard, making them easy to interrupt. Disabled by default.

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
