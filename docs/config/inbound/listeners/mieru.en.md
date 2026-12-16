# Mieru

```{.yaml linenums="1"}
listeners:
  - name: mieru-in-1
    type: mieru
    port: 10823 # port-range notation supported, such as 200,302 or 401-429
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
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

Transport, required; one of `TCP`/`UDP`.

`port` is required and supports port-range notation.

### users

User settings, required and must not be empty, in `username: password` format.
The matched username can be used in `IN-USER` rules.

### traffic-pattern

A base64 string for fine-tuning network behavior (low entropy, TCP fragmentation, etc.); empty uses the default behavior.

### user-hint-is-mandatory

When enabled, connections are rejected if the client sends no user hint; default `false`.

### tcp-idle-timeout

Close the underlying TCP connection after both uplink and downlink have been idle for this many seconds.
Default `0` (not set); when set, the minimum is `60`.
