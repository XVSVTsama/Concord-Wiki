# Tunnel

Port forwarding inbound: traffic received on the listen port is forwarded to a fixed target.
Forwarded connections go out according to `rules` (or the common fields `rule` / `proxy`).

```{.yaml linenums="1"}
listeners:
  - name: tunnel-in
    type: tunnel
    port: 10816
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    network: [tcp, udp]
    target: target.com:443
```

## [Common Fields](./index.md)

## Protocol Settings

### network

Network types to listen on, required; a list of `tcp` and `udp`. Missing `network` and `target` keys are checked when the configuration loads.

### target

Forwarding target address, required, in `host:port` format; the format is checked when the inbound is built.

The top-level `tunnels` is port forwarding; see [Tunnel](../../tunnels.md).
