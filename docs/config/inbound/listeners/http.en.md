# HTTP

```{.yaml linenums="1"}
listeners:
  - name: http-in
    type: http
    port: 7890
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    users:
      - username: username1
        password: password1
```

## [Common Fields](./index.md)

## Protocol Settings

### users

This Listener's authentication account list; each entry requires both `username` and `password`.
If this field is omitted, the global [user authentication](../port.md#authentication) is used; once written as a list, authentication follows this list entirely, where `users: []` means no authentication.
The username that authenticates successfully can be used in `IN-USER` rules.
