# SOCKS

```{.yaml linenums="1"}
listeners:
  - name: socks-in
    type: socks
    port: 7891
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

Whether to enable UDP (SOCKS5 UDP ASSOCIATE); default `true`.

### users

User authentication list; each entry contains `username` and `password`.
When omitted, the global [user authentication](../port.md#authentication) is used; once written as a list, this Listener's list takes precedence, where `users: []` means no authentication.
A username that passes authentication can be used in `IN-USER` rules.
