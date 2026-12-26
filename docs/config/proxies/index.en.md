---
description: "Common fields for Concord outbound proxies: shared node options and entry points to each protocol page (Shadowsocks, VMess, VLESS, Trojan, Hysteria2, WireGuard, etc.)."
---

# Common Fields

`proxies` is an array of nodes. This section lists options shared by all nodes; for protocol-specific fields, see the corresponding page, and when a protocol page explains an option differently, that protocol page takes precedence.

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

[Direct](./direct.md)

### `reject`

Rejects the connection; see [Built-in Outbounds](./built-in.md) for details.

### `dns`

[DNS Outbound](./dns.md)

### `rematch`

[Rematch](./rematch.md)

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

### `easytier`

EasyTier provides proxying through an overlay network, describing the network topology with options such as `network-name`, `peers`, and `listeners`, rather than the common `server` and `port` form.

For TLS settings related to the nodes on this page, see [TLS Configuration](./tls.md); for transport-layer options such as `network`, see [Transport Configuration](./transport.md).

## name

Required; the node name. Node names must be unique within the same profile.

## type

Required; specifies the node protocol type. The allowed values are listed above.

## server

The node server address, which can be a domain name or an IP address. All node types except `direct`, `reject`, `dns`, `rematch`, and `easytier` must provide `server`.

When `wireguard` uses the `peers` form, the server address is provided by each peer instead.

## port

The node server port. All protocols except `direct`, `reject`, `dns`, `rematch`, and `easytier` require a port.

`hysteria` and `hysteria2` may use `ports` to specify port hopping ranges instead, and `mieru` can use `port-range` in its place; if `wireguard` uses the `peers` form, the port is provided in the corresponding peer.

`easytier` is configured through information such as the network name, peer list, and listeners; it does not read the common `server` and `port` fields here.

## ip-version

Determines which kind of IP address the outbound uses; when the node server is specified as a domain name, it also constrains the address family used to resolve that domain.

Allowed values are `dual`, `ipv4`, `ipv6`, `ipv4-prefer`, and `ipv6-prefer`; default `dual`.

* `ipv4`: IPv4 addresses only.
* `ipv6`: IPv6 addresses only.
* `ipv4-prefer`: Prefer IPv4: for dual-stack addresses, TCP dials concurrently and prefers IPv4; UDP takes the first IPv4 address in the dual-stack resolution results.
* `ipv6-prefer`: Prefer IPv6: for dual-stack addresses, TCP dials concurrently and prefers IPv6; UDP takes the first IPv6 address in the dual-stack resolution results.

## udp

Controls whether the node carries UDP traffic; disabled by default.

UDP is enabled by default for `direct`, `hysteria`, `hysteria2`, `tuic`, `shadowquic`, and `openvpn` nodes.



## interface-name

Binds the node's connections to the specified outbound network interface and sends them through that interface. This option is effective on Linux, Android, macOS, iOS, and Windows, and applies only to global unicast destinations.

## routing-mark

Sets a routing mark for connections initiated by the node. This feature works only on Linux and Android and is ignored on other platforms; it likewise applies only to global unicast destinations.

## tfo

Enables TCP Fast Open. Supported platforms are Linux, Android, macOS, and iOS; it has no effect on Windows. It affects TCP connections only and is disabled by default.

## mptcp

Enables Multipath TCP. Only Linux supports it (excluding Android); other platforms treat it as regular TCP. It applies to TCP connections only and is disabled by default.

## dialer-proxy

Causes the current node to establish its network connection through another node first; the value is the `name` of a [proxy group](../proxy-groups/index.md) or outbound proxy. See [dialer-proxy](./dialer-proxy.md).

## smux

Adds multiplexing to an outbound using sing-mux. Every outbound type except `rematch` can be wrapped with `smux`, and its underlying connections are still established over the outbound's own TCP connection.

### smux.enabled

Enables multiplexing; disabled by default.

### smux.protocol

Selects the multiplexing protocol; supports `smux`, `yamux`, and `h2mux`, default `h2mux`.

### smux.max-connections

Upper limit on the number of underlying connections. When set to a non-zero value, whether to open a new connection is determined jointly by this limit and `min-streams`, and `max-streams` does not participate in the decision.

### smux.min-streams

The minimum number of multiplexed streams an existing connection must carry before a new connection is opened. When both `max-connections` and `max-streams` are `0`, this field instead indicates the per-connection stream limit; if all three are `0`, the limit is `8`.

### smux.max-streams

Limits the number of streams carried by a single connection. When `max-connections` is non-zero, this field has no effect; when `max-connections` is `0`, it takes precedence over `min-streams`.

### smux.statistic

Only affects configuration parsing; it does not change the connection method or statistics. Disabled by default.

### smux.only-tcp

Restricts multiplexing to TCP only. When enabled, UDP no longer goes through smux and is instead carried by the node's own UDP support; disabled by default.

### smux.padding

Enables padding; disabled by default.

### smux.brutal-opts

TCP Brutal-related parameters.

#### smux.brutal-opts.enabled

Whether to negotiate TCP Brutal congestion control with the server; once negotiated successfully, the server controls the sending rate. Disabled by default.

#### smux.brutal-opts.up

Uplink bandwidth; the default unit is Mbps.

#### smux.brutal-opts.down

Downlink bandwidth; the default unit is Mbps.
