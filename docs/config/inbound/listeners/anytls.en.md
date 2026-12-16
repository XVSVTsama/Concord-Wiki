# AnyTLS

```{.yaml linenums="1"}
listeners:
  - name: anytls-in-1
    type: anytls
    port: 10818
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    users:
      username1: password1
      username2: password2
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
    # allow-insecure: false # allow serving without TLS encryption (only behind nginx/Caddy)
    padding-scheme: ""
```

## [Common Fields](./index.md)

See [Common Fields](./index.md#tls) for the TLS fields.
`shadow-tls` and `jls-config` are mutually exclusive with plain TLS; only one can be enabled. See [Common Fields](./index.md#security) for the full fields.

!!! warning ""
    When `allow-insecure` is not `true`, at least one of `certificate` with `private-key`, `shadow-tls` or `jls-config` must be set.

## Protocol Settings

### users

User settings in `username: password` format.The matched username can be used in `IN-USER` rules.

### padding-scheme

Padding scheme string; empty uses the default scheme.
See the [AnyTLS protocol documentation](https://github.com/anytls/anytls-go/blob/main/docs/protocol.md#cmdupdatepaddingscheme) for the format.

### allow-insecure

Allow serving without TLS or another security wrapper; default `false`. Only for setups where a front proxy such as nginx or Caddy terminates TLS.
