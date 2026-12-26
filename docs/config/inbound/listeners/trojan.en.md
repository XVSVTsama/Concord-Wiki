# Trojan

```{.yaml linenums="1"}
listeners:
  - name: trojan-in-1
    type: trojan
    port: 10819
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        password: password1
    # ws-path: "/" # non-empty enables the WebSocket transport
    # grpc-service-name: "GunService" # non-empty enables the gRPC transport
    certificate: ./server.crt # certificate PEM text, or a certificate path inside the home directory
    private-key: ./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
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
    # reality-config: # mutually exclusive with certificate / private-key
    #   dest: test.com:443
    #   private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
    #   short-id:
    #     - 0123456789abcdef
    #   server-names:
    #     - test.com
    #   # max-time-difference: 0 # in microseconds
    #   # proxy: "" # which outbound connects to the fallback target
    #   limit-fallback-upload:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
    #   limit-fallback-download:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
    # ss-option: # wraps another Shadowsocks layer around Trojan
    #   enabled: false
    #   method: aes-128-gcm
    #   password: "example"
    # allow-insecure: false # allow serving without TLS encryption (only when behind nginx or Caddy)
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields.
Plain TLS, `reality-config`, `shadow-tls` and `jls-config` are mutually exclusive — only one can be enabled; see [Common Fields](./index.md#security) for the complete fields.

If `allow-insecure` is not `true`, at least one of `certificate` with `private-key`, `shadow-tls`, `jls-config`, `reality-config` or `ss-option` must be configured, otherwise the inbound is skipped.

## Protocol Settings

### users

User list, required. Each entry must have `password`; `username` may be omitted. A username that passes authentication can be used in `IN-USER` rules.

### ss-option

Wraps an extra Shadowsocks layer around Trojan; it takes effect only with `enabled: true`, and in that case `password` must be filled in.
#### ss-option.method

`method` can be `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305` and so on; spellings such as `AEAD_AES_128_GCM` are also supported. Empty is treated as `aes-128-gcm`.

### ws-path

Configuration fields for the WebSocket transport; see [Common Fields](./index.md#carriers).

### grpc-service-name

Configuration fields for the gRPC transport; see [Common Fields](./index.md#carriers).

### allow-insecure

When set to `true`, allows serving without TLS or another security wrapper; default `false`.
