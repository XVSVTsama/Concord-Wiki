# WireGuard

## peer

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
  #   version: 3        # 3 is V3, anything else is Legacy; two flavours only
  #   jc: 5
  #   jmin: 500
  #   jmax: 501
  #   s1: 30
  #   s2: 40
  #   s3: 50
  #   s4: 8
  #   h1: 123456        # single value or range, e.g. 123456-123999
  #   h2: 67543
  #   h3: 123123
  #   h4: 32345
  #   i1: <b 0xf6ab3267fa><b 0xf6ab><t><r 10>
  #   i2: <b 0xf6ab3267fa><r 100>
  #   i3: ""
  #   i4: ""
  #   i5: ""
  #   j1: <b 0xffffffff><c><b 0xf6ab><t><r 10>  # Legacy
  #   j2: <c><b 0xf6ab><t><wt 1000>             # Legacy
  #   j3: <t><b 0xf6ab><c><r 10>                # Legacy
  #   itime: 60                                 # Legacy
  #   header-protection-key: <base64, 32 bytes>  # V3
  #   content-padding-addition: "0-100"         # V3
  #   rekey-after-time: "100-120"               # V3
  #   rekey-timeout: "5-10"                     # V3
  #   reject-after-time: "170-190"              # V3
  #   keepalive-timeout: "10-20"                # V3
  #   max-handshake-attempts: "15-20"           # V3
  #   random-trailers: true                     # V3
  #   disable-cookies: true                     # V3

```

## peers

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

`version: 3` is V3 and anything else is Legacy; two flavours only. For the fields, see the example above: `jc`/`jmin`/`jmax`, `s1`–`s4`, `h1`–`h4` and `i1`–`i5` are shared; `j1`–`j3` and `itime` belong to Legacy and are not part of V3; `header-protection-key`, `content-padding-addition`, `rekey-after-time`, `rekey-timeout`, `reject-after-time`, `keepalive-timeout`, `max-handshake-attempts`, `random-trailers` and `disable-cookies` belong to V3. Options that leave the wire format unchanged run as plain WireGuard.

### remote-dns-resolve

When enabled, target domains are resolved through the `dns` servers inside the tunnel. Disabled by default.

### dns

DNS servers used for remote resolution (array of strings); effective when `remote-dns-resolve: true`.

Only plain UDP/TCP servers are accepted: a bare IP, IP:port, or a `udp://`/`tcp://` address.

