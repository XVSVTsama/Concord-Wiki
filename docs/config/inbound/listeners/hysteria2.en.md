# Hysteria2

```{.yaml linenums="1"}
listeners:
  - name: hy-in
    type: hysteria2
    port: 8443
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    users:
      user1: password1
      user2: password2
    up: 1000 # Mbps by default; "100 Mbps" etc. also accepted
    down: 1000
    ignore-client-bandwidth: false
    obfs: salamander # salamander / gecko, empty disables
    obfs-password: obfs-password
    # obfs-min-packet-size: 0 # minimum packet length for gecko obfuscation
    # obfs-max-packet-size: 0 # maximum packet length for gecko obfuscation
    masquerade: ""
    # udp-mtu: 0 # 0 uses the default 1197
    # cwnd: 0 # initial BBR congestion window (packets), 0 uses the default 32
    # bbr-profile: "" # standard / conservative / aggressive, default standard
    # initial-stream-receive-window: 0
    # max-stream-receive-window: 0
    # initial-connection-receive-window: 0
    # max-connection-receive-window: 0
    # realm-opts:
    #   enable: true # must be enabled manually
    #   server-url: https://realm.example.com
    #   token: public
    #   realm-id: my-cabin-1f3a8c2e9b
    #   stun-servers:
    #     - stun.nextcloud.com:3478
    #     - stun.sip.us:3478
    #   # proxy: DIRECT # which outbound connects to server-url
    #   # TLS settings for server-url: sni, skip-cert-verify, name-cert-verify,
    #   # fingerprint, certificate, private-key, alpn
    alpn:
      - h3
    certificate:./server.crt # certificate PEM text, or a certificate path inside the home directory
    private-key:./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert:./client-ca.crt
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields. When `certificate` and `private-key` are omitted, a self-signed certificate is generated automatically and kept across reloads.

## Protocol Settings

### users

Users and their authentication passwords, in `username: password` format.
The username takes no part in authentication; it is only used for [inbound rule](../../rules/index.md#in-user) matching.

### up / down

Rate settings; bare numbers are in Mbps, and forms such as `100 Mbps` or `10 MBps` are also accepted.

### ignore-client-bandwidth

When enabled, ignore the bandwidth set by the client and use the conventional congestion control algorithm (BBR); default `false`.

### obfs / obfs-password

QUIC traffic obfuscation; one of `salamander`/`gecko`, empty disables.
`obfs-password` is required when enabled. `gecko` can also set `obfs-min-packet-size` and `obfs-max-packet-size`.

!!! warning ""
    Enabling obfuscation makes the server incompatible with standard QUIC connections and loses the ability to masquerade as HTTP/3.

### masquerade

Masquerade as HTTP/3 traffic. Unauthenticated requests are handled this way; when empty, 404 is always returned.

| Type | Example | Description |
|---|---|---|
| `file` | `file:///home/user/.config/concord/www` | Serve as a file server (the directory must be inside the home directory) |
| `http/https` | `http://127.0.0.1:8080` | Act as a reverse proxy; connections go out according to the rules |

### realm-opts

NAT traversal settings, used together with [Hysteria2 Realm](./hysteria2-realm.md).
Enabled with `enable: true`; `server-url`, `realm-id` and at least one `stun-servers` entry are required.
`token` is the Realm service token; `proxy` names the outbound used to connect to `server-url`.
The remaining fields are TLS settings for `server-url`.

### alpn

TLS ALPN list; default `h3`.The client must send one of the list entries, otherwise authentication fails.

### udp-mtu

UDP MTU; `0` uses the default `1197`.

### cwnd / bbr-profile

`cwnd` is the initial BBR congestion window (packets); `0` uses the default `32`.
`bbr-profile` is one of `standard`/`conservative`/`aggressive`, default `standard`.

### initial-stream-receive-window / max-stream-receive-window / initial-connection-receive-window / max-connection-receive-window

Stream and connection receive window sizes in bytes; `0` uses the internal defaults.
