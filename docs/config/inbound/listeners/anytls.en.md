# AnyTLS

```{.yaml linenums="1"}
listeners:
  - name: anytls-in-1
    type: anytls
    port: 10818
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    users:
      username1: password1
      username2: password2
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
    # allow-insecure: false # allow serving without TLS encryption (only when behind nginx or Caddy)
    padding-scheme: ""
```

## [Common Fields](./index.md)

Complete TLS field descriptions are in [Common Fields](./index.md#tls). `shadow-tls` and `jls-config` are mutually exclusive with plain TLS; only one of the three can be enabled; see [Common Fields](./index.md#security) for the field list.

When `allow-insecure` is not `true`, at least one of the pair `certificate` with `private-key`, `shadow-tls` or `jls-config` must be configured.

## Protocol Settings

### users

User table, written as `username: password`. A username that passes authentication can be used in `IN-USER` rules.

### padding-scheme

Padding scheme string; when omitted, the default scheme is used.
For the format, see the [AnyTLS protocol documentation](https://github.com/anytls/anytls-go/blob/main/docs/protocol.md#cmdupdatepaddingscheme).

### allow-insecure

When set to `true`, serving is allowed even without TLS or another security wrapper; default `false`.
