# Trojan

```{.yaml linenums="1"}
listeners:
  - name: trojan-in-1
    type: trojan
    port: 10819
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        password: password1
    # ws-path: "/" # non-empty enables the WebSocket transport
    # grpc-service-name: "GunService" # non-empty enables the gRPC transport
    certificate:./server.crt # certificate PEM text, or a certificate path inside the home directory
    private-key:./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert:./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #...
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
    # ss-option: # wrap an extra Shadowsocks layer around Trojan
    #   enabled: false
    #   method: aes-128-gcm
    #   password: "example"
    # allow-insecure: false # allow serving without TLS encryption (only behind nginx/Caddy)
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields.
`reality-config`, `shadow-tls` and `jls-config` are mutually exclusive with plain TLS; only one can be enabled. See [Common Fields](./index.md#security) for the full fields.

!!! warning ""
    When `allow-insecure` is not `true`, at least one of `certificate` with `private-key`, `shadow-tls`, `jls-config`, `reality-config` or `ss-option` must be set.

## Protocol Settings

### users

User list, required.Each entry has `username` and `password`.The matched username can be used in `IN-USER` rules.

### ss-option

Wrap an extra Shadowsocks layer around Trojan. Enabled with `enabled: true`; `password` is required.
`method` is one of `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`, etc.; names in the `AEAD_AES_128_GCM` form are also accepted. Empty means `aes-128-gcm`.

### ws-path / grpc-service-name

Transport fields; see [Common Fields](./index.md#carriers).

### allow-insecure

Allow serving without TLS or another security wrapper; default `false`. Only for setups where a front proxy such as nginx or Caddy terminates TLS.
