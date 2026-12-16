# Mixed

Mixed inbound: HTTP forwarding, the HTTPS CONNECT tunnel and SOCKS5 are all supported on the same port.
Any program that supports an HTTP or SOCKS proxy can connect to this port.

```{.yaml linenums="1"}
listeners:
  - name: mixed-in
    type: mixed
    port: 7892
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    udp: true
    users:
      - username: username1
        password: password1
```

## [Common Fields](./index.md)

## Protocol Settings

### udp

Whether to listen for UDP (SOCKS5 UDP ASSOCIATE); default `true`.

### users

User authentication list; each entry has `username` and `password`.
When omitted, the global [user authentication](../port.md#authentication) applies. When set, this list takes precedence; `users: []` means no authentication.
The matched username can be used in `IN-USER` rules.
