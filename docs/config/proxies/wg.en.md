# WireGuard

## peer



```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  private-key: <客户端私钥，base64>
  server: wg.example.com
  port: 51820
  ip: 10.0.0.2
  ipv6: fd00::2
  public-key: <服务端公钥，base64>
  # pre-shared-key: <预共享密钥，base64>
  # reserved: [1, 2, 3]  # 字符串格式也是合法的
  # persistent-keepalive: 0
  # ip-stack:
  #   congestion-controller: cubic
  # refresh-server-ip-interval: 0
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
  # 如果存在则开启AmneziaWG功能
  # amnezia-wg-option:
  #   version: 3        # 3 为 V3，其余为 Legacy，只分两档
  #   jc: 5
  #   jmin: 500
  #   jmax: 501
  #   s1: 30
  #   s2: 40
  #   s3: 50
  #   s4: 8
  #   h1: 123456        # 单值或范围，如 123456-123999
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
  #   header-protection-key: <base64，32 字节>  # V3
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



When multiple peers need to be configured, each peer must fill in `allowed-ips`, and they must be distinguishable from one another. In this case, the top-level `server`, `port`, `public-key`, and `pre-shared-key` are all ignored.

A top-level `reserved` setting serves as the default value for peers that do not fill in `reserved` themselves; `private-key` is still specified only at the top level.

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  ip: 10.0.0.2
  ipv6: fd00::2
  private-key: <客户端私钥，base64>
  peers:
    - server: wg.example.com
      port: 51820
      public-key: <服务端公钥，base64>
      allowed-ips: ['0.0.0.0/0']
      # pre-shared-key: <预共享密钥，base64>
      # reserved: [1, 2, 3]  # 字符串格式也是合法的
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
```

[Common Fields](./index.md)

### ip

IPv4 address used by the local host within the WireGuard network.

### ipv6

IPv6 address used by the local host within the WireGuard network.

### private-key

WireGuard private key used by the client, given in base64 encoding.

### public-key

Base64-encoded server WireGuard public key.

### allowed-ips

Restricts which IP ranges can be forwarded through this peer (string array). Every peer must fill it in when using the `peers` form; the simplified form does not configure `allowed-ips` at the top level, and routing is determined by rules.

### pre-shared-key

Pre-shared key agreed upon in advance by both sides.

### reserved

Values of the reserved field of WireGuard packets; required for some WARP nodes.

### persistent-keepalive

Sends keepalive packets periodically to maintain the connection, in seconds; default `0` (not sent).

### ip-stack

IP stack-related settings.

#### ip-stack.congestion-controller

Congestion control algorithm used by TCP inside the tunnel; can be `cubic`, `reno`, or `bbr`, default `cubic`; when filled in as `bbr3`, it actually runs as `cubic`.

### mtu

Tunnel MTU; default `1408`, allowed range 1280–65495; out-of-range values are clamped to the boundary.

### refresh-server-ip-interval

How many seconds between re-resolving a peer's `server` domain and refreshing the endpoint address; default `0` seconds (no refresh).

### amnezia-wg-option

Setting `version` to `3` uses V3; all other values use Legacy, with only these two tiers. The specific fields can be found in the example above: `jc`, `jmin`, `jmax`, `s1`–`s4`, `h1`–`h4`, and `i1`–`i5` exist in both tiers; `j1`–`j3` and `itime` belong only to Legacy, and V3 does not have these fields; `header-protection-key`, `content-padding-addition`, `rekey-after-time`, `rekey-timeout`, `reject-after-time`, `keepalive-timeout`, `max-handshake-attempts`, `random-trailers`, and `disable-cookies` belong to V3. If these parameters do not change the actual wire format, the node runs as regular WireGuard.

### remote-dns-resolve

When enabled, destination domain names are resolved by the `dns` servers inside the tunnel instead; disabled by default.

### dns

DNS servers used for remote resolution (string array), effective when `remote-dns-resolve: true`.

Only plain UDP/TCP server addresses are accepted (a bare IP, `IP:port`, `udp://` and `tcp://`); other entries are skipped with a warning, and the node is rejected if no usable server remains.
