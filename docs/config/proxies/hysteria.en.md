# Hysteria

Based on QUIC; UDP is enabled by default. TLS is always enabled.

```{.yaml linenums="1"}
proxies:
- name: "hysteria"
  type: hysteria
  server: server.com
  port: 443
  # ports: 1000,2000-3000,4000 # port hopping range; at least one of this and port must be set
  # hop-interval: 10
  auth-str: yourpassword
  # auth: base64-token
  # obfs: obfs_str
  protocol: udp # udp or wechat-video
  # obfs-protocol: wechat-video
  up: "30 Mbps" # Mbps if no unit is given
  down: "200 Mbps"
  # up-speed: 30
  # down-speed: 200
  # sni: server.com
  # alpn: [h3]
  # skip-cert-verify: false
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # recv-window-conn: 12582912
  # recv-window: 52428800
  # disable-mtu-discovery: false
  # fast-open: true
```

[Common fields](./index.md)

[TLS fields](./tls.md)

## port / ports

`port` is an integer port; `ports` is a port hopping range string, e.g. `1000,2000-3000,4000`. At least one of the two must be set.

When `ports` is set, the port hops within the range at the given interval. With `protocol: wechat-video`, `ports` is ignored, and setting only `ports` without `port` leaves no usable port.

## hop-interval

Port hopping interval. Default: `10` seconds.

## auth-str

Authentication string.

## auth

Base64-encoded authentication token; when set, it takes precedence over `auth-str`.

## obfs

Obfuscation key. With `protocol: udp` it enables XPlus obfuscation; with `wechat-video` it serves as that protocol's key.

## protocol

`udp` or `wechat-video`. Default: `udp`.

## obfs-protocol

Synonymous with `protocol`; when set, it takes precedence over `protocol`.

## up / down

Required. Upload/download bandwidth, e.g. `"30 Mbps"`. Without a unit, the value is in Mbps.

Even when `up-speed`/`down-speed` are set, `up`/`down` for the corresponding direction must still be set.

## up-speed / down-speed

A non-zero value overrides the bandwidth of the corresponding `up`/`down` direction, in Mbps. If unset or `0`, `up`/`down` are used.

## recv-window-conn / recv-window

`recv-window-conn` is the per-stream receive window and `recv-window` the connection-level receive window, in bytes. Combined semantics: when `recv-window` is `0` or unset, both use the defaults (stream `15728640`, connection `67108864`) and setting `recv-window-conn` alone has no effect; when only `recv-window` is set, the stream window is `6291456`; when both are set, each uses its given value.

## disable-mtu-discovery

Disables path MTU discovery. Disabled by default.

## fast-open

Enables Fast Open, reducing connection setup latency. Disabled by default.
