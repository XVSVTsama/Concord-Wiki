# ShadowQUIC

The ShadowQUIC inbound runs on top of QUIC, with authentication performed by JLS.
Traffic that fails JLS authentication is forwarded to the masquerade upstream configured by `jls-upstream`.

```{.yaml linenums="1"}
listeners:
  - name: shadowquic-in-1
    type: shadowquic
    port: 10822
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: username
        password: password
    jls-upstream:
      addr: www.example.com:443
      # sni: example.com # derived from addr when empty
      # proxy: proxy # which outbound connects to the masquerade upstream
      # rate-limit: 0 # forwarding rate limit in bit/s, 0 means unlimited
    # alpn:
    #   - h3
    # quic-versions: [v1]
    # congestion-controller: bbr # cubic / new_reno / bbr, default cubic
    # up: 100 Mbps
    # down: 100 Mbps
    # ignore-client-bandwidth: false
    # cwnd: 0 # initial BBR congestion window (packets); 0 uses the default 32
    # bbr-profile: "" # standard / conservative / aggressive, default standard
    # max-idle-time: 30000
    # max-datagram-frame-size: 1400
    # recv-window-conn: 0
    # recv-window: 0
    # disable-mtu-discovery: false
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

## Protocol Settings

### users

Authenticated user array, required and must not be empty. Each element must have both `username` and `password`, neither of which may be an empty string.
A username that passes authentication can be used in `IN-USER` rules.

### jls-upstream

The QUIC masquerade upstream that connections go to when JLS authentication fails; `addr` is required.

#### jls-upstream.addr

Address of the masquerade upstream, written as `host:port`.

#### jls-upstream.sni

SNI used toward the masquerade upstream target; when empty, derived from the hostname in `addr`.

#### jls-upstream.proxy

Outbound used to connect to the masquerade upstream; when empty, selected according to the rules.

#### jls-upstream.rate-limit

Rate limit when forwarding to the masquerade upstream, in bit/s; `0` means unlimited.

### alpn

ALPN list for QUIC/TLS, default `h3`.

### quic-versions

The server offers only QUIC v1. `quic-versions` can be left empty (equivalent to enabling only v1), written as `v1`, or written as `[v1, v2]`; once v2 is included, received QUIC v2 packets are forwarded to `jls-upstream`. Writing only `[v2]` is rejected when the configuration loads.

### congestion-controller

Available congestion control algorithms are `cubic`, `new_reno` and `bbr`, default `cubic`.
`bbr_meta_v1` and `bbr_meta_v2` are equivalent to `bbr`.

### up

Speed limit for the server's upload direction (that is, the client's download direction) in Brutal bandwidth negotiation. A bare number is interpreted as Mbps; forms such as `100 Mbps` are also accepted.

### down

Speed of the server's download direction (that is, the client's upload direction) in Brutal bandwidth negotiation. A bare number is interpreted as Mbps; writing `100 Mbps` and the like is also accepted.

### ignore-client-bandwidth

Default `false`. Here `down` is only used for gating and does not determine the Brutal rate. Let the client's declared receive rate be `rx`: when `down` is non-zero, this option is `true` and `rx` is `0`, no Brutal negotiation response is returned; when `down` is `0` and this option is `true`, or `rx` is `0`, BBR is used; otherwise the Brutal rate is `min(rx, up)`, or `rx` when `up` is `0`.

### cwnd

Initial BBR congestion window (in packets); `0` uses the default value `32`.

### bbr-profile

BBR tuning profile; can be `standard`, `conservative` or `aggressive`, default `standard`.

### max-idle-time

Maximum idle time of a connection, in milliseconds, default `30000`.

### max-datagram-frame-size

Maximum size of a UDP datagram frame, in bytes, default `1400`.

### recv-window-conn

Receive window for a single stream, in bytes; writing `0` uses the internal default.

### recv-window

Connection-level receive window, in bytes; writing `0` uses the internal default.

### disable-mtu-discovery

`true` disables path MTU discovery; default `false`.
