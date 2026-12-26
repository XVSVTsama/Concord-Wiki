# Hysteria2

```{.yaml linenums="1"}
listeners:
  - name: hy-in
    type: hysteria2
    port: 8443
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    users:
      user1: password1
      user2: password2
    up: 1000 # Mbps by default; "100 Mbps" etc. can also be written
    down: 1000
    ignore-client-bandwidth: false
    obfs: salamander # salamander / gecko, empty disables
    obfs-password: obfs-password
    # obfs-min-packet-size: 0 # minimum packet size for gecko obfuscation
    # obfs-max-packet-size: 0 # maximum packet size for gecko obfuscation
    masquerade: ""
    # udp-mtu: 0 # 0 uses the default 1197
    # cwnd: 0 # initial BBR congestion window (packets); 0 uses the default 32
    # bbr-profile: "" # standard / conservative / aggressive, default standard
    # initial-stream-receive-window: 0
    # max-stream-receive-window: 0
    # initial-connection-receive-window: 0
    # max-connection-receive-window: 0
    # realm-opts:
    #   enable: true # default false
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
    certificate: ./server.crt # certificate PEM text, or a certificate path inside the home directory
    private-key: ./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert: ./client-ca.crt
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields. If neither `certificate` nor `private-key` is filled in, a self-signed certificate is generated automatically and kept across reloads.

## Protocol Settings

### users

Mapping from usernames to passwords, written as `username: password`.
The username does not participate in authentication; it is used only for matching in [inbound rules](../../rules/index.md#in-user).

### up

The server's send-direction rate. A bare number is in Mbps, or it can be written as text with a unit such as `100 Mbps` or `10 MBps`.

### down

The server's receive-direction rate. A bare number is likewise interpreted as Mbps; forms such as `100 Mbps` or `10 MBps` are also accepted.

### ignore-client-bandwidth

Default `false`. Let the client's declared receive rate be `rx`; the branches are: when `down` is non-zero, `ignore-client-bandwidth: true` and `rx` is `0`, no successful authentication response is returned; when `down` is `0` and `ignore-client-bandwidth: true`, BBR is used; otherwise, when `rx` is non-zero the Brutal rate is `min(rx, up)` (or `rx` if `up` is `0`), and when `rx` is `0`, BBR is used.

### obfs

Obfuscates QUIC packets; can be `salamander` or `gecko`, and empty disables it. Once enabled, the server can no longer interoperate with standard QUIC clients, and thus can no longer masquerade as an HTTP/3 site.

### obfs-password

Required when obfuscation is enabled. When `gecko` is chosen, the range of obfuscated packet lengths can also be set through `obfs-min-packet-size` and `obfs-max-packet-size`.

Obfuscation makes the server incompatible with standard QUIC connections, and the HTTP/3 masquerade capability is lost accordingly.

### masquerade

Specifies how unauthenticated requests are answered as an HTTP/3 site; when empty, 404 is always returned.

#### `file`

``file:///home/user/.config/concord/www``

Serves this directory as a static file server; the directory must be inside the home directory.

#### Reverse proxy

``http://127.0.0.1:8080``

Used as a reverse proxy; connections initiated toward the target go out according to the rules.

### realm-opts

Configuration needed for NAT traversal, used together with [Hysteria2 Realm](./hysteria2-realm.md).
It is enabled only when `enable: true`; in that case `server-url`, `realm-id` and at least one `stun-servers` entry are required.
#### realm-opts.token

Token used to access the Realm service.

#### proxy

Specifies which outbound is used when connecting to `server-url`. The remaining fields at the same level are TLS settings for connecting to `server-url`.

### alpn

TLS ALPN list, default `h3`; the client must send one of the values in the list.

### udp-mtu

UDP MTU; writing `0` uses the default value `1197`.

### cwnd

Initial BBR congestion window (in packets); `0` uses the default value `32`.

### bbr-profile

BBR tuning profile; can be `standard`, `conservative` or `aggressive`, default `standard`.

### initial-stream-receive-window

Initial value of the per-stream receive window, in bytes. The final window is the larger of this item and `max-stream-receive-window`; writing `0` counts as the internal default `8 MiB`.

### max-stream-receive-window

Maximum value of the per-stream receive window, in bytes. The final window is the larger of `initial-stream-receive-window` and this item; writing `0` counts as the internal default `8 MiB`.

### initial-connection-receive-window

Initial value of the connection-level receive window, in bytes. The final window is the larger of this item and `max-connection-receive-window`; writing `0` counts as the internal default `20 MiB`.

### max-connection-receive-window

Maximum value of the connection-level receive window, in bytes. The final window is the larger of `initial-connection-receive-window` and this item; writing `0` counts as the internal default `20 MiB`.
