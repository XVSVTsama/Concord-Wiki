# Hysteria2

Hysteria2 is also built on QUIC, with UDP enabled by default and TLS mandatory.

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
  # bbr-profile: standard # standard/conservative/aggressive，默认 standard
  # cwnd: 32
  # udp-mtu: 1200
  obfs: salamander # 默认为空，如果填写则开启obfs，目前支持salamander和 gecko
  obfs-password: yourpassword
  # obfs-min-packet-size: 512
  # obfs-max-packet-size: 1200
  sni: server.com
  skip-cert-verify: false
  name-cert-verify: example.com
  fingerprint: xxxx # server certificate fingerprint; when set, certificate fingerprint verification is enabled
  alpn:
    - h3
  # realm-opts:
  #   enable: true # default false
  #   server-url: https://realm.hy2.io
  #   token: public
  #   realm-id: my-cabin-1f3a8c2e9b
  #   stun-servers:
  #     - stun.nextcloud.com:3478
  #     - stun.sip.us:3478
  #     - global.stun.twilio.com:3478
  #   # TLS settings for server-url (sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key)
  #   # skip-cert-verify： false
  #   # name-cert-verify: example.com
  #   # ......
  # handshake-timeout: 30
  # initial-stream-receive-window: 8388608
  # max-stream-receive-window: 8388608
  # initial-connection-receive-window: 20971520
  # max-connection-receive-window: 20971520
```

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## ports

When set, enables port hopping. The format is a comma-separated list of ports or port ranges, e.g. `443,20000-30000`. At least one of `port` and `ports` must be provided.

## hop-interval

Interval between port switches; can be a string or an integer, default `30` seconds, with a minimum of `5` seconds.

It can also be written as `"15-30"`, in which case the next switch interval is chosen randomly within that range each time.

## password

Password used for account authentication.

## up

Local upper bound for the Brutal uplink rate. Brutal is enabled only when the server does not return `auto` and `up` is non-zero; in that case the actual rate is the smaller of the rate returned by the server and this value, and if the server returns `0` or no rate, `up` is used directly. When the server returns `auto` or this value is `0`, BBR is used instead. When the unit is omitted, Mbps is assumed.

## down

Reported to the server as the desired receive rate. When no unit is given, the unit is Mbps.

## obfs

Obfuscator type for QUIC traffic; supports `salamander` and `gecko`. Leave empty to disable obfuscation.

## obfs-password

Password used by the QUIC obfuscator.

## obfs-min-packet-size

Minimum packet size on the wire (in bytes); only needs to be set when the obfuscator is `gecko`.

## obfs-max-packet-size

Maximum packet size on the wire (in bytes); only needs to be set when the obfuscator is `gecko`.

## bbr-profile

How aggressive BBR is; can be `standard`, `conservative`, or `aggressive`, default `standard`. See the `up` and `down` descriptions above for the conditions for enabling Brutal.

## cwnd

Initial congestion window in packets; default `32`.

## udp-mtu

Maximum size in bytes that a single UDP datagram can reach; when `0` or omitted, the built-in default is used.

## realm-opts

Establishes the connection to the server with the help of a realm control server, for NAT traversal. While this option is enabled, neither `ports` port hopping nor `dialer-proxy` can be used.

### realm-opts.enable

Must be explicitly enabled; off by default.

### realm-opts.server-url

Required when realm is enabled; the URL of the realm control server. The connection is initiated over HTTP/1.1.

### realm-opts.token

Authentication token identifying the client to the control server.

### realm-opts.realm-id

The realm identifier used for this connection.

### realm-opts.stun-servers

A set of STUN server addresses (string array), e.g. `stun.nextcloud.com:3478`.

### realm-opts TLS

TLS options for `server-url`: `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, and `private-key`; see [TLS Configuration](./tls.md) for the meaning of each field.

### realm-opts.alpn

This field is ignored; realm connections always use `http/1.1` for ALPN.

## initial-stream-receive-window

Initial size of the per-stream receive window (in bytes). The final window is the larger of this value and `max-stream-receive-window`; if set to `0` or left empty, the default is used.

## max-stream-receive-window

Upper bound of the per-stream receive window (in bytes). The final window is the larger of `initial-stream-receive-window` and this value; if set to `0` or left empty, the default is used.

## initial-connection-receive-window

Initial size of the connection-level receive window (in bytes). The final window is the larger of this value and `max-connection-receive-window`; when `0` or omitted, the default is used.

## max-connection-receive-window

Upper bound of the connection-level receive window (in bytes). The final window is the larger of `initial-connection-receive-window` and this value; when `0` or omitted, the default is used.

## handshake-timeout

Handshake wait timeout, in seconds; default `0`.

A single dial waits at most for the time specified by this field, and cannot exceed the remaining time of the outer connection; when set to `0`, it is constrained only by the outer connection's timeout.
