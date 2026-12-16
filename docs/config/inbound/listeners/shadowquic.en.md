# ShadowQUIC

Inbound based on QUIC and JLS.
Traffic that fails JLS authentication is forwarded to the `jls-upstream` masquerade upstream.

```{.yaml linenums="1"}
listeners:
  - name: shadowquic-in-1
    type: shadowquic
    port: 10822
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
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
    # cwnd: 0 # initial BBR congestion window (packets), 0 uses the default 32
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

Authenticated user list, required with at least one entry. Each entry has `username` and `password`, neither of which may be empty.
The matched username can be used in `IN-USER` rules.

### jls-upstream

The QUIC masquerade upstream that connections failing JLS authentication are forwarded to; `addr` is required.

#### jls-upstream.addr

masquerade upstream address, in `host:port` format.

#### jls-upstream.sni

masquerade target SNI; derived from the host name in `addr` when empty.

#### jls-upstream.proxy

outbound used to connect to the masquerade upstream; when empty, connections go out according to the rules.

#### jls-upstream.rate-limit

forwarding rate limit in bit/s; `0` means unlimited.

### alpn

ALPN list; default `h3`.

### quic-versions

The server serves QUIC v1 only. `quic-versions` takes `v1` or `[v1, v2]`; QUIC v2 traffic is forwarded to `jls-upstream`. `[v2]` alone is not accepted.

### congestion-controller

Congestion control algorithm; one of `cubic`/`new_reno`/`bbr`, default `cubic`.
`bbr_meta_v1` and `bbr_meta_v2` are equivalent to `bbr`.

### up / down

Brutal bandwidth negotiation.
`up` is the server-side upload (client download) speed limit; `down` is the server-side download (client upload) speed.
Bare numbers are in Mbps; forms such as `100 Mbps` are also accepted.

### ignore-client-bandwidth

`down` only gates the negotiation and does not set the Brutal rate; default `false`. With the client's declared receive rate as `rx`: when `down` is non-zero, `ignore-client-bandwidth: true` and `rx` is `0`, no Brutal negotiation response is returned; when `down` is `0` with `ignore-client-bandwidth: true`, or `rx` is `0`, BBR is used; otherwise the Brutal rate is `min(rx, up)`, or `rx` when `up` is `0`.

### cwnd / bbr-profile

`cwnd` is the initial BBR congestion window (packets); `0` uses the default `32`.
`bbr-profile` is one of `standard`/`conservative`/`aggressive`, default `standard`.

### max-idle-time

Maximum idle time in milliseconds; default `30000`.

### max-datagram-frame-size

Maximum UDP datagram frame size in bytes; default `1400`.

### recv-window-conn / recv-window

`recv-window-conn` is the stream-level receive window and `recv-window` the connection-level receive window, in bytes; `0` uses the internal defaults.

### disable-mtu-discovery

Disable path MTU discovery; default `false`.
