# SOCKS

```{.yaml linenums="1"}
listeners:
  - name: socks-in
    type: socks
    port: 7891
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
