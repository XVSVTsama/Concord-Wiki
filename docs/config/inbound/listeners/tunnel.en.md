# Tunnel

The `tunnel` inbound forwards traffic received on its listen port to a fixed target.
Forwarded connections, like those of other inbounds, have their outbound chosen by the global `rules` or by the common fields `rule` and `proxy`.

```{.yaml linenums="1"}
listeners:
  - name: tunnel-in
    type: tunnel
    port: 10816
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    network: [tcp, udp]
    target: target.com:443
```

## [Common Fields](./index.md)

## Protocol Settings

### network

Required; describes which networks to listen on, as a list composed of `tcp` and `udp`. Whether `network` and `target` are present is checked when the configuration is loaded.

### target

Required forwarding target, written as `host:port`; this format is only validated when the inbound is built.

The top-level `tunnels` configures the same kind of port forwarding; see [Tunnel](../../tunnels.md) for details.
