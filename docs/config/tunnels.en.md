# Tunnels

`tunnels` forwards TCP or UDP traffic on a local listening port to a fixed target, optionally sending it through a specific outbound.

Each entry declares a local listening address and its corresponding forwarding target.

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,114.114.114.114:53,proxy
- network: [tcp, udp]
  address: 127.0.0.1:7777
  target: example.com:443
  proxy: proxy
```


## Single-line form

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,8.8.8.8:53,proxy
```


```{.yaml linenums="1"}
tunnels:
- tcp,127.0.0.1:6553,8.8.8.8:53
```

## Multi-line form

```{.yaml linenums="1"}
tunnels:
- network: [tcp, udp]
  address: 127.0.0.1:6553
  target: 8.8.8.8:53
  proxy: proxy
```

### network

Declares the transport-layer protocols to listen on.

Values are `tcp` or `udp`, and both can be enabled at once; the single-line form uses `tcp/udp`, while the multi-line form uses a list.


### address

Local listening address, in `host:port` form.

The host part can be an IP literal or `localhost`, and can be omitted; when omitted, for example `:6553`, it listens on all IPv4 addresses. IPv6 addresses must be placed in square brackets.

### target

Forwarding target address, in `host:port` format.

The host can be a domain name or an IP; the port is required.

### proxy

Optional field; give the name of an existing outbound in `proxies` or `proxy-groups` so that traffic is sent through that outbound; referencing a non-existent name reports an error on load.

When omitted, the outbound is decided by the current running mode and routing rules.

In the examples above, connections to local `127.0.0.1:6553` are forwarded through `proxy` to `8.8.8.8:53`.
