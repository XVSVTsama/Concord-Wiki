# Hysteria

Hysteria runs over QUIC; UDP support is enabled by default and TLS is always in effect.

```{.yaml linenums="1"}
proxies:
- name: "hysteria"
  type: hysteria
  server: server.com
  port: 443
  # ports: 1000,2000-3000,4000 # 端口跳跃范围，与 port 至少填一项
  # hop-interval: 10
  auth-str: yourpassword
  # auth: base64-token
  # obfs: obfs_str
  protocol: udp # udp 或 wechat-video
  # obfs-protocol: wechat-video
  up: "30 Mbps" # 不写单位默认为 Mbps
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

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## port

Port given as an integer; at least one of `port` and `ports` must be provided.

## ports

Port hopping ranges, written as `1000,2000-3000,4000`; at least one of it and `port` must be provided.

Once `ports` is configured, the client switches ports within the listed ranges at the set interval. If `protocol` is `wechat-video`, the ranges do not take effect; in that case, specifying only `ports` without `port` leaves no port available.

## hop-interval

Interval between port hops; default `10` seconds.

## auth-str

The string used for authentication.

## auth

Base64-encoded authentication token; when provided, it takes precedence over `auth-str`.

## obfs

Obfuscation key. When `protocol: udp`, it enables XPlus obfuscation; when the protocol is `wechat-video`, it is used as the key for that mode.

## protocol

Either `udp` or `wechat-video`; default `udp`.

## obfs-protocol

Has the same values and meaning as `protocol`; if both are present, this field takes precedence.

## up

Upload bandwidth, required, e.g. `"30 Mbps"`; when the unit is omitted, Mbps is assumed. Even if `up-speed` is also set, `up` cannot be omitted.

## down

Download bandwidth, required, e.g. `"30 Mbps"`; when the unit is omitted, it is treated as Mbps. Even if `down-speed` is configured, this field is still required.

## up-speed

Overrides the upload bandwidth in `up`, in Mbps. It takes effect only when the value is non-zero; if unset or `0`, `up` is used instead.

## down-speed

Overrides the download bandwidth in `down`, in Mbps. It is effective when non-zero; if left empty or set to `0`, `down` is used instead.

## recv-window-conn

Size of the per-stream receive window (in bytes). If `recv-window` is `0` or not configured, this field and `recv-window` both fall back to their defaults (per-stream `15728640`, connection `67108864`), so setting only this field has no effect; when both are configured, each uses its own specified value.

## recv-window

Size of the connection-level receive window (in bytes). When this field is `0` or not configured, both use their defaults (per-stream `15728640`, connection `67108864`); when only this field is configured, the per-stream window takes `6291456`; when both are present, each is handled according to its own specified value.

## disable-mtu-discovery

Whether to disable path MTU discovery; default false (discovery remains enabled).

## fast-open

Enables Fast Open to shorten connection setup time; disabled by default.
