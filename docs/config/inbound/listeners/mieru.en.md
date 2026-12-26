# Mieru

```{.yaml linenums="1"}
listeners:
  - name: mieru-in-1
    type: mieru
    port: 10823 # port-range notation supported, such as 200,302 or 401-429
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    transport: TCP # TCP / UDP
    users:
      username1: password1
      username2: password2
    # traffic-pattern: "" # base64 string for fine-tuning network behavior
    # user-hint-is-mandatory: false
    # tcp-idle-timeout: 1800
```

## [Common Fields](./index.md)

## Protocol Settings

### transport

Required underlying transport; only `TCP` or `UDP` can be written.

`port` must also be filled in; port ranges work here as well.

### users

Required mapping containing at least one user, written in `username: password` form.
A username that passes authentication can be used in `IN-USER` rules.

### traffic-pattern

Base64 string used to fine-tune network behavior such as low-entropy appearance and TCP fragmentation; when empty, default behavior is used.

### user-hint-is-mandatory

When set to `true`, connections are rejected if the client does not send a user hint; default `false`.

### tcp-idle-timeout

After both the uplink and downlink have been idle for this many seconds, the underlying TCP connection is closed.
Default `0` means unset; once set, the minimum is `60`.
