# HTTP

```{.yaml linenums="1"}
listeners:
  - name: http-in
    type: http
    port: 7890
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    users:
      - username: username1
        password: password1
```

## [Common Fields](./index.md)

## Protocol Settings

### users

User authentication list; each entry has `username` and `password`.
When omitted, the global [user authentication](../port.md#authentication) applies. When set, this list takes precedence; `users: []` means no authentication.
The matched username can be used in `IN-USER` rules.
