# VMess

```{.yaml linenums="1"}
listeners:
  - name: vmess-in-1
    type: vmess
    port: 10814
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        uuid: 9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68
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
    # reality-config: # mutually exclusive with certificate / private-key
    #   dest: test.com:443
    #   private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
    #   short-id:
    #     - 0123456789abcdef
    #   server-names:
    #     - test.com
    #   # max-time-difference: 0 # in microseconds
    #   # proxy: "" # which outbound connects to the fallback target
    #   limit-fallback-upload: # rate limit for fallback connections that fail verification
    #     after-bytes: 0 # start rate limiting after this many bytes
    #     bytes-per-sec: 0 # base rate (bytes/s), 0 means disabled
    #     burst-bytes-per-sec: 0 # burst rate (bytes/s)
    #   limit-fallback-download:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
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
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields.
`reality-config`, `shadow-tls`, `jls-config` and plain TLS are mutually exclusive — only one can be chosen; see [Common Fields](./index.md#security) for the complete fields.

## Protocol Settings

### users

User list, required; each entry must provide `uuid`, while `username` may be omitted.
A matched username can be used in `IN-USER` rules.

The server verifies requests using the AEAD method.

### ws-path

For the WebSocket transport fields, see [Common Fields](./index.md#carriers).

### grpc-service-name

For the gRPC transport fields, see [Common Fields](./index.md#carriers).
