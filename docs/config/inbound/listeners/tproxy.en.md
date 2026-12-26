# TProxy

`tproxy` is a transparent proxy inbound that supports both TCP and UDP traffic.
This type is available on Linux and Android.

```{.yaml linenums="1"}
listeners:
  - name: tproxy-in
    type: tproxy
    port: 7894
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    udp: true
```

## [Common Fields](./index.md)

## Protocol Settings

### udp

Whether to listen for UDP; default `true`.
