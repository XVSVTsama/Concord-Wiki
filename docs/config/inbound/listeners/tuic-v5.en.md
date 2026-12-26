# TUIC v5

```{.yaml linenums="1"}
listeners:
  - name: tuicv5-in
    type: tuic
    port: 10004
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    users:
      00000000-0000-0000-0000-000000000000: PASSWORD-0
      00000000-0000-0000-0000-000000000001: PASSWORD-1
    # token: # TUIC v4; can be configured together with users
    #   - TOKEN
    certificate: ./server.crt # certificate PEM text, or a certificate path inside the home directory
    private-key: ./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert: ./client-ca.crt
    congestion-controller: bbr # cubic / new_reno / bbr
    # cwnd: 0 # initial BBR congestion window (packets), 0 uses the default 32
    # bbr-profile: "" # standard / conservative / aggressive, default standard
    max-idle-time: 15000
    authentication-timeout: 1000
    alpn:
      - h3
    max-udp-relay-packet-size: 1500
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields. When `certificate` and `private-key` are not filled in, a self-signed certificate is issued automatically and kept after reloads.

The same `tuic` inbound supports both `users` (v5) and `token` (v4); both can appear in the configuration at the same time, and clients of both kinds can connect. See [Inbound Configuration](../index.md#shortcuts) for the top-level shortcut.

## Protocol Settings

### users

User table for TUIC v5, written as `UUID: password` key-value pairs; every key must be a valid UUID.
During authentication, `IN-USER` receives the normalized UUID text.

### congestion-controller

Congestion control algorithm; supports `cubic`, `new_reno` and `bbr`, default `cubic`.
`bbr_meta_v1` and `bbr_meta_v2` are equivalent to `bbr`.

### cwnd

Initial BBR congestion window (in packets); `0` means using the default value `32`.

### bbr-profile

BBR tuning profile; can be `standard`, `conservative` or `aggressive`, default `standard`.

### max-idle-time

Maximum idle time, in milliseconds, default `15000`.

### authentication-timeout

Authentication timeout, in milliseconds, default `1000`.

### alpn

TLS Application-Layer Protocol Negotiation list, default `h3`.

### max-udp-relay-packet-size

Maximum size of a UDP relay packet, in bytes, default `1500`; the total length of a datagram frame including protocol overhead is capped at `1400` bytes, and anything beyond is counted as `1400`.
