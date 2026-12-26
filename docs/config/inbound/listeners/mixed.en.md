# Mixed

The `mixed` inbound lets the same port provide both HTTP proxying (including the HTTPS CONNECT tunnel) and SOCKS5; therefore programs that support only HTTP or only SOCKS can connect directly.

```{.yaml linenums="1"}
listeners:
  - name: mixed-in
    type: mixed
    port: 7892
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    udp: true
    users:
      - username: username1
        password: password1
```

## [Common Fields](./index.md)

## Protocol Settings

### udp

Whether to listen for UDP (handled as SOCKS5 UDP ASSOCIATE); default `true`.

### users

User authentication list; each entry requires `username` and `password`.
Without this field, the global [user authentication](../port.md#authentication) is used; once written as a list, this one takes precedence, where `users: []` means no authentication.
A matched username can be used in `IN-USER` rules.
