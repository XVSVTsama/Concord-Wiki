# Tunnels

Traffic forwarding tunnels. They can forward TCP/UDP traffic, optionally through a proxy.

A tunnel listens on a local address and forwards traffic to a fixed target.

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,114.114.114.114:53,proxy
- network: [tcp, udp]
  address: 127.0.0.1:7777
  target: example.com:443
  proxy: proxy
```

Each tunnel can be written in a single-line or a multi-line form. The two are equivalent.

## Single-line form

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,8.8.8.8:53,proxy
```

The single-line order corresponds to `network`/`address`/`target`/`proxy` in the multi-line form. `proxy` may be omitted:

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

The network types to listen on.

Allowed values: `tcp/udp`; both may be given.

In the single-line form they are joined with `/`, as in `tcp/udp`. In the multi-line form this is a list of strings.

### address

The local listening address, in `host:port` form.

The host is an IP literal or `localhost`, and may be omitted. For example, `:6553` listens on all IPv4 addresses.

### target

The target address to forward to, in `host:port` form.

The host may be a domain name or an IP address. The port is required.

### proxy

Optional. Sends the traffic through a `proxies`/`proxy-groups` entry; give its name.

If omitted, the outbound is decided by the running mode and the routing rules. If the given name does not exist, loading the configuration fails with an error.

In the example above, connecting to `127.0.0.1:6553` reaches `8.8.8.8:53` through `proxy`.
