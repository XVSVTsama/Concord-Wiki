# VLESS

```{.yaml linenums="1"}
listeners:
  - name: vless-in-1
    type: vless
    port: 10817
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        uuid: 9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68
        flow: xtls-rprx-vision
    # ws-path: "/" # non-empty enables the WebSocket transport
    # grpc-service-name: "GunService" # non-empty enables the gRPC transport
    # xhttp-config: # non-empty enables the XHTTP transport
    #   path: "/"
    #   host: ""
    #   mode: auto # auto / stream-one / stream-up / packet-up
    #   no-sse-header: false
    #   x-padding-bytes: "100-1000"
    #   x-padding-obfs-mode: false
    #   x-padding-key: x_padding
    #   x-padding-header: Referer
    #   x-padding-placement: queryInHeader # queryInHeader / cookie / header / query
    #   x-padding-method: repeat-x # repeat-x / tokenish
    #   session-placement: path # path / query / cookie / header
    #   session-key: ""
    #   seq-placement: path # path / query / cookie / header
    #   seq-key: ""
    #   uplink-data-placement: body # body / cookie / header
    #   uplink-data-key: ""
    #   sc-max-buffered-posts: 30
    #   sc-stream-up-server-secs: "20-80"
    #   sc-max-each-post-bytes: 1000000
    # decryption: "mlkem768x25519plus.native.600s.<X25519 private key>.<ML-KEM-768 seed>" # VLESS Encryption server-side settings
    # certificate:./server.crt # certificate PEM text, or a certificate path inside the home directory
    # private-key:./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert:./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #...
    #   -----END ECH KEYS-----
    reality-config:
      dest: test.com:443
      private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
      short-id:
        - 0123456789abcdef
      server-names:
        - test.com
      # max-time-difference: 0 # in microseconds
      # proxy: "" # which outbound connects to the fallback target
      limit-fallback-upload: # rate limit for fallback connections that fail verification
        after-bytes: 0 # start rate limiting after this many bytes
        bytes-per-sec: 0 # base rate (bytes/s), 0 disables
        burst-bytes-per-sec: 0 # burst rate (bytes/s)
      limit-fallback-download:
        after-bytes: 0
        bytes-per-sec: 0
        burst-bytes-per-sec: 0
    # shadow-tls: # see "Security Wrappers" under Common Fields
    #   enable: true
    #   version: 3
    #   users:
    #     - name: shadow-tls-user
    #       password: shadow-tls-password
    #   handshake:
    #     dest: www.example.com:443
    # jls-config: # see "Security Wrappers" under Common Fields
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # allow-insecure: false # allow serving without TLS encryption (only behind nginx/Caddy)
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields.
`reality-config`, `shadow-tls` and `jls-config` are mutually exclusive with plain TLS; only one can be enabled. See [Common Fields](./index.md#security) for the full fields.

When `allow-insecure` is not `true`, at least one of `certificate` with `private-key`, `shadow-tls`, `jls-config`, `reality-config` or `decryption` must be set.

## Protocol Settings

### users

User list, required. Each entry has `uuid` and an optional `flow` (such as `xtls-rprx-vision`); `username` may be omitted.
The matched username can be used in `IN-USER` rules.

Users with `flow: xtls-rprx-vision` use Vision on top of the Listener's own TLS, the TLS 1.3 record layer of `reality-config` or `jls-config`, or `decryption`; requests without flow are also accepted.
With a `ws-path`, `grpc-service-name` or `xhttp-config` transport configured, Vision holds only on top of `decryption`; on top of `shadow-tls` likewise only through `decryption`.

### decryption

VLESS Encryption server-side settings, starting with `mlkem768x25519plus`.
It contains the appearance mode (`native`/`xorpub`/`random`), ticket lifetime, optional padding, and the X25519 private key and ML-KEM-768 seed (several can be chained).

It can be used alone or combined with TLS, `reality-config`, `shadow-tls`, `ws-path` or `grpc-service-name`.
`none` or empty means disabled.

### xhttp-config

XHTTP transport settings; not enabled when `path`, `host` and `mode` are all empty.
`mode` is one of `auto`/`stream-one`/`stream-up`/`packet-up`; HTTP/1.1 and HTTP/2 are supported.
The remaining fields are padding and session placement options; see the example comments for their values.

### ws-path / grpc-service-name

Transport fields; see [Common Fields](./index.md#carriers).

### allow-insecure

Allow serving without TLS or another security wrapper; default `false`.
