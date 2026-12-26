# Hysteria2 Realm

Hysteria2 Realm is a rendezvous service that the `realm-opts.server-url` of Hysteria2 inbounds or outbounds points to.
It uses HTTP/1.1: it serves HTTPS when TLS is configured, and plaintext HTTP otherwise.

```{.yaml linenums="1"}
listeners:
  - name: hysteria2-realm-in-1
    type: hysteria2-realm
    port: 10820
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    token: public
    max-realms: 65536 # upper limit on the total number of Realms, 0 means no limit
    max-realms-per-ip: 4 # Realm limit per single client IP, 0 means no limit
    trusted-proxy-header: "" # request header to read the real client IP from, such as X-Forwarded-For
    realm-name-pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$" # regex that the Realm name must match
    # certificate: ./server.crt # certificate PEM text, or a certificate path inside the home directory
    # private-key: ./server.key # private key PEM text, or a private key path inside the home directory
    # client-auth-type: "" # mTLS, see "TLS Fields" under Common Fields
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
```

## [Common Fields](./index.md)

TLS fields such as certificates are described in [Common Fields](./index.md#tls).

## Protocol Settings

### token

Access token, required; the `realm-opts` side must fill in the same `token`.

### max-realms

Upper limit on the total number of Realms; default `65536`, `0` means no limit.

### max-realms-per-ip

Upper limit on the number of Realms a single client IP can register; default `4`, `0` means unlimited.

### trusted-proxy-header

Which request header (for example `X-Forwarded-For`) to read the real client IP from; when empty, the source address of the TCP connection is used. The read IP participates in the per-IP Realm quota calculation.


### realm-name-pattern

Regular expression that Realm names must match; default `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`.
