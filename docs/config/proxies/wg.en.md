# WireGuard

## Simplified form

With only one peer, the simplified form can be used.

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  private-key: <client-private-key-base64>
  server: wg.example.com
  port: 51820
  ip: 10.0.0.2
  ipv6: fd00::2
  public-key: <server-public-key-base64>
  # pre-shared-key: <pre-shared-key-base64>
  # reserved: [1, 2, 3]  # string format is also valid
  # persistent-keepalive: 0
  # ip-stack:
  #   congestion-controller: cubic
  # refresh-server-ip-interval: 0
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # identifier of an outbound proxy. When non-empty, the connection is made through the specified proxy/proxy-group
  # remote-dns-resolve: true # force remote DNS resolution; default false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # effective only when remote-dns-resolve is true
  # enables AmneziaWG when present
  # amnezia-wg-option:
  #   version: 2                                        # 3 means v3, anything else is the legacy version
  #   jc: 5                                             # AmneziaWG v1.0+
  #   jmin: 500                                         # AmneziaWG v1.0+
  #   jmax: 501                                         # AmneziaWG v1.0+
  #   s1: 30                                            # AmneziaWG v1.0+
  #   s2: 40                                            # AmneziaWG v1.0+
  #   s3: 50                                            # AmneziaWG v1.5+
  #   s4: 8                                             # AmneziaWG v1.5+
  #   h1: 123456                                        # AmneziaWG v1.0/v1.5 support a single value only; v2+ also supports ranges
  #   h2: 67543                                         # AmneziaWG v1.0/v1.5 support a single value only; v2+ also supports ranges
  #   h3: 123123                                        # AmneziaWG v1.0/v1.5 support a single value only; v2+ also supports ranges
  #   h4: 32345                                         # AmneziaWG v1.0/v1.5 support a single value only; v2+ also supports ranges
  #   i1: <b 0xf6ab3267fa><b 0xf6ab><t><r 10>           # AmneziaWG v1.5+
  #   i2: <b 0xf6ab3267fa><r 100>                       # AmneziaWG v1.5+
  #   i3: ""                                            # AmneziaWG v1.5+
  #   i4: ""                                            # AmneziaWG v1.5+
  #   i5: ""                                            # AmneziaWG v1.5+
  #   j1: <b 0xffffffff><c><b 0xf6ab><t><r 10>          # AmneziaWG v1.5 only (removed in v2+)
  #   j2: <c><b 0xf6ab><t><wt 1000>                     # AmneziaWG v1.5 only (removed in v2+)
  #   j3: <t><b 0xf6ab><c><r 10>                        # AmneziaWG v1.5 only (removed in v2+)
  #   itime: 60                                         # AmneziaWG v1.5 only (removed in v2+)
  #   header-protection-key: >-                         # AmneziaWG v3+
  #     MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=
  #   random-trailers: true                             # AmneziaWG v3.1+, applies to handshake messages only

```

## Full form

The full form can specify multiple peers.

With multiple peers, each peer must set `allowed-ips` to distinguish them. In this case the top-level `server`, `port`, `public-key`, and `pre-shared-key` no longer take effect.

Top-level `reserved` serves as the default for peers that do not set it; `private-key` is still specified at the top level.

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  ip: 10.0.0.2
  ipv6: fd00::2
  private-key: <client-private-key-base64>
  peers:
    - server: wg.example.com
      port: 51820
      public-key: <server-public-key-base64>
      allowed-ips: ['0.0.0.0/0']
      # pre-shared-key: <pre-shared-key-base64>
      # reserved: [1, 2, 3]  # string format is also valid
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # identifier of an outbound proxy. When non-empty, the connection is made through the specified proxy/proxy-group
  # remote-dns-resolve: true # force remote DNS resolution; default false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # effective only when remote-dns-resolve is true
```

[Common fields](./index.md)

### ip

IPv4 address used by this host on the WireGuard network.

### ipv6

IPv6 address used by this host on the WireGuard network.

### private-key

Base64-encoded WireGuard client private key.

A usable public/private key pair can be generated with the command `wg genkey | tee privatekey | wg pubkey > publickey`.

### public-key

Base64-encoded WireGuard server public key.

### allowed-ips

IP ranges forwarded through this peer (array of strings). In the `peers` form, every peer must set it; in the simplified form, top-level `allowed-ips` is not set and routing rules decide.

### pre-shared-key

Pre-shared key.

### reserved

Value of the WireGuard protocol reserved field. Some WARP nodes require it.

### persistent-keepalive

Periodically sends keepalive packets to maintain the connection. Default: `0` seconds (not sent).

### ip-stack

IP stack configuration.

#### ip-stack.congestion-controller

TCP congestion control algorithm inside the tunnel: `cubic`, `reno`, or `bbr`. Default: `cubic`. `bbr3` runs as `cubic`.

### mtu

MTU. Default: `1408`. Range 1280–65495; values outside are clamped to the bounds.

### refresh-server-ip-interval

Periodically re-resolves the peer's `server` domain and updates the endpoint address. Default: `0` seconds (no refresh).

### amnezia-wg-option

Setting this enables AmneziaWG obfuscation. For the fields, see the comments in the example above: `version`, `jc`/`jmin`/`jmax`, `s1`–`s4`, `h1`–`h4`, `i1`–`i5`, `j1`–`j3`, `itime`, `header-protection-key`, etc.


### remote-dns-resolve

When enabled, target domains are resolved through the `dns` servers inside the tunnel. Disabled by default.

### dns

DNS servers used for remote resolution (array of strings); effective when `remote-dns-resolve: true`.

Only plain UDP/TCP servers are accepted: a bare IP, IP:port, or a `udp://`/`tcp://` address.

## Translating from a standard WireGuard configuration file

Suppose there is a standard WireGuard configuration file like this:

```ini
[Interface]
Address = <local-tunnel-IP>
ListenPort = <local-listen-port>
PrivateKey = <local-private-key>
DNS = <DNS-to-use>
MTU = <preset-MTU>

[Peer]
AllowedIPs = <forwarded-IP-ranges>
Endpoint = <remote-address>:<remote-port>
PublicKey = <remote-public-key>
```

The corresponding node configuration is:

```{.yaml linenums="1"}
- name: "wg"
  type: wireguard
  ip: <local-tunnel-IPv4>
  ipv6: <local-tunnel-IPv6>  # delete if there is no IPv6 address
  private-key: <local-private-key>
  peers:
    - server: <remote-address>
      port: <remote-port>
      public-key: <remote-public-key>
      allowed-ips: ['0.0.0.0/0']     # split routing is handled by rules
      # reserved: [1, 2, 3]        # fill in if needed
  udp: true
  mtu: <preset-MTU>               # set as needed; delete if unused
  remote-dns-resolve: true    # set as needed; delete if unused
  dns: <DNS-to-use>             # set as needed; delete if unused
```
