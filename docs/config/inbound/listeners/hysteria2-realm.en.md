# Hysteria2 Realm

Hysteria2 Realm rendezvous service, which the `server-url` in the `realm-opts` of Hysteria2 inbounds and outbounds points to.
Served over HTTP/1.1: HTTPS when TLS is configured, otherwise plaintext HTTP.

```{.yaml linenums="1"}
listeners:
  - name: hysteria2-realm-in-1
    type: hysteria2-realm
    port: 10820
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    token: public
    max-realms: 65536 # maximum total number of Realms, 0 means unlimited
    max-realms-per-ip: 4 # Realm limit per client IP, 0 means unlimited
    trusted-proxy-header: "" # request header to read the real client IP from, such as X-Forwarded-For
    realm-name-pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$" # regex the Realm name must match
    # certificate:./server.crt # certificate PEM text, or a certificate path inside the home directory
    # private-key:./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert:./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #...
    #   -----END ECH KEYS-----
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields.

## Protocol Settings

### token

Access token, required. The `realm-opts` side fills in the same `token`.

### max-realms

Maximum total number of Realms; default `65536`, `0` means unlimited.

### max-realms-per-ip

Maximum number of Realms a single client IP can register; default `4`, `0` means unlimited.

### trusted-proxy-header

Request header to read the real client IP from, such as `X-Forwarded-For`. When empty, the connection's source IP is used.
Fill this in only when the service sits behind a trusted reverse proxy.

### realm-name-pattern

Regular expression the Realm name must match; default `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`.
