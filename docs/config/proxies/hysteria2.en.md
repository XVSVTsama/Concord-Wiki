# Hysteria2

Based on QUIC; UDP is enabled by default. TLS is always enabled.

```{.yaml linenums="1"}
proxies:
- name: "hysteria2"
  type: hysteria2
  server: server.com
  port: 443
  ports: 443-8443
  hop-interval: 30
  password: yourpassword
  up: "30 Mbps"
  down: "200 Mbps"
  # bbr-profile: standard # standard/conservative/aggressive, default standard
  # cwnd: 32
  # udp-mtu: 1200
  obfs: salamander # empty by default; set to enable obfs, currently salamander and gecko are supported
  obfs-password: yourpassword
  # obfs-min-packet-size: 512
  # obfs-max-packet-size: 1200
  sni: server.com
  skip-cert-verify: false
  name-cert-verify: example.com
  fingerprint: xxxx # setting a fingerprint enables SSL pinning; obtain it with openssl x509 -noout -fingerprint -sha256 -inform pem -in yourcert.pem
  alpn:
    - h3
  # realm-opts:
  #   enable: true # must be enabled manually
  #   server-url: https://realm.hy2.io
  #   token: public
  #   realm-id: my-cabin-1f3a8c2e9b
  #   stun-servers:
  #     - stun.nextcloud.com:3478
  #     - stun.sip.us:3478
  #     - global.stun.twilio.com:3478
  #   # TLS settings for server-url are supported below (sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key)
  #   # skip-cert-verify: false
  #   # name-cert-verify: example.com
  #   # ......
  # handshake-timeout: 30
  # initial-stream-receive-window: 8388608
  # max-stream-receive-window: 8388608
  # initial-connection-receive-window: 20971520
  # max-connection-receive-window: 20971520
```

[Common fields](./index.md)

[TLS fields](./tls.md)

## ports

Enables port hopping when set. Format: comma-separated ports and ranges, e.g. `443,20000-30000`. At least one of `port` and `ports` must be set.

## hop-interval

Port hopping interval (string or integer). Default: `30` seconds; minimum `5`.

You can set `"15-30"` to pick the switching interval randomly within the range each time. Only one range is supported; commas are not allowed.

## password

Authentication password.

## up/down

`down` is advertised to the server as the desired receive rate; `up` caps the local Brutal upload rate. Brutal is enabled when the server does not reply `auto` and `up` is non-zero, at the smaller of the server's reply rate and `up` (or `up` when the reply is `0` or absent); a server reply of `auto`, or `up` of `0`, leaves BBR in use. Without a unit, the value is in Mbps.

## obfs

QUIC traffic obfuscator type: `salamander` or `gecko`. Empty disables it.

## obfs-password

QUIC traffic obfuscator password.

## obfs-min-packet-size

Minimum on-wire packet size, in bytes. Set only for `gecko`.

## obfs-max-packet-size

Maximum on-wire packet size, in bytes. Set only for `gecko`.

## bbr-profile

BBR aggressiveness: `standard`, `conservative`, or `aggressive`. Default: `standard`. See `up`/`down` for when Brutal is enabled.

## cwnd

Initial congestion window (in packets). Default: `32`.

## udp-mtu

Maximum size of UDP datagrams, in bytes. `0` or unset uses the default.

## realm-opts

Connects to the server through a realm control server (NAT traversal). When enabled, `ports` port hopping and `dialer-proxy` cannot be set at the same time.

### realm-opts.enable

Must be enabled manually. Disabled by default.

### realm-opts.server-url

Required when enabled. Realm control server URL, accessed over HTTP/1.1.

### realm-opts.token

Control server authentication token.

### realm-opts.realm-id

Realm identifier.

### realm-opts.stun-servers

List of STUN servers (array of strings), e.g. `stun.nextcloud.com:3478`.

### realm-opts TLS

TLS settings for `server-url`: `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`. See [TLS configuration](./tls.md) for their meanings.

### realm-opts.alpn

Ignored; the ALPN is fixed to `http/1.1`.

## initial-stream-receive-window / max-stream-receive-window

Initial and maximum values of the per-stream receive window, in bytes. The actual window is the larger of the two; `0` or unset uses the default.

## initial-connection-receive-window / max-connection-receive-window

Initial and maximum values of the connection-level receive window, in bytes. The actual window is the larger of the two; `0` or unset uses the default.

## handshake-timeout

Handshake timeout, in seconds. Default: `0`.

A single dial waits at most the smaller of this value and the outer connection's remaining time. `0` means only the outer connection timeout applies.
