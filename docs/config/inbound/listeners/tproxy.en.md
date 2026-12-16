# TProxy

TProxy transparent proxy inbound; can proxy TCP and UDP traffic.
Works on Linux and Android. The system firewall and policy routing must direct traffic into this port.

```{.yaml linenums="1"}
listeners:
  - name: tproxy-in
    type: tproxy
    port: 7894
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    udp: true
```

## [Common Fields](./index.md)

## Protocol Settings

### udp

Whether to listen for UDP; default `true`.
