# TUIC v4

```{.yaml linenums="1"}
listeners:
  - name: tuicv4-in
    type: tuic
    port: 10003
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    token:
      - TOKEN
    # users: # TUIC v5; can be configured together with token
    #   00000000-0000-0000-0000-000000000000: PASSWORD-0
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

See [Common Fields](./index.md#tls) for the TLS fields. If neither `certificate` nor `private-key` is filled in, the inbound automatically generates a self-signed certificate and keeps it unchanged across reloads.

The same `tuic` inbound can configure both `token` (v4) and `users` (v5), so clients of both versions can connect. See [Inbound Configuration](../index.md#shortcuts) for the top-level shortcut.

## Protocol Settings

### token

Array of authentication tokens used by TUIC v4.

### congestion-controller

Congestion control algorithm; can be `cubic`, `new_reno` or `bbr`, default `cubic`.
`bbr_meta_v1` and `bbr_meta_v2` are both treated as `bbr`.

### cwnd

Initial BBR congestion window (in packets); writing `0` uses the default value `32`.

### bbr-profile

BBR tuning profile; can be `standard`, `conservative` or `aggressive`, default `standard`.

### max-idle-time

Maximum idle time of a connection, in milliseconds, default `15000`.

### authentication-timeout

Timeout for waiting for client authentication to complete, in milliseconds, default `1000`.

### alpn

TLS ALPN list, default `h3`.

### max-udp-relay-packet-size

Target maximum size of a UDP relay packet, in bytes, default `1500`. When constructing a datagram frame, protocol overhead is added and the total frame length is capped at `1400` bytes, so anything beyond that cap is truncated to it.
