# TUIC v5

```{.yaml linenums="1"}
listeners:
  - name: tuicv5-in
    type: tuic
    port: 10004
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    users:
      00000000-0000-0000-0000-000000000000: PASSWORD-0
      00000000-0000-0000-0000-000000000001: PASSWORD-1
    # token: # TUIC v4; can be configured together with users
    #   - TOKEN
    certificate:./server.crt # certificate PEM text, or a certificate path inside the home directory
    private-key:./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert:./client-ca.crt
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

See [Common Fields](./index.md#tls) for the TLS fields. When `certificate` and `private-key` are omitted, a self-signed certificate is generated automatically and kept across reloads.

The same `tuic` inbound can configure both `users` (v5) and `token` (v4), so both kinds of clients can connect. For the top-level shortcut, see [Inbound Configuration](../index.md#shortcuts).

## Protocol Settings

### users

TUIC v5 user settings in `UUID: password` format; keys must be valid UUIDs.
The matched UUID can be used in `IN-USER` rules.

### congestion-controller

Congestion control algorithm; one of `cubic`/`new_reno`/`bbr`, default `cubic`.
`bbr_meta_v1` and `bbr_meta_v2` are equivalent to `bbr`.

### cwnd / bbr-profile

`cwnd` is the initial BBR congestion window (packets); `0` uses the default `32`.
`bbr-profile` is one of `standard`/`conservative`/`aggressive`, default `standard`.

### max-idle-time

Maximum idle time in milliseconds; default `15000`.

### authentication-timeout

Authentication timeout in milliseconds; default `1000`.

### alpn

TLS ALPN list; default `h3`.

### max-udp-relay-packet-size

Maximum UDP relay packet size in bytes; default `1500`. The datagram frame including protocol overhead is capped at `1400` bytes, and anything beyond counts as `1400`.
