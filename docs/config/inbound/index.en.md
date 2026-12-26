---
description: "Concord inbound configuration: how proxy ports, TUN and listeners protocol servers receive traffic."
---

# Inbound Configuration

Concord's inbound entry points fall into three categories: proxy ports, TUN and Listeners. Whether an entry point is reachable from an external network depends on its listen address, system routing and firewall configuration.

`listeners`, `tunnels` and the shortcuts described below are started and stopped by the host; when run as a standalone process, these entry points open immediately after startup.

On Android, privileged ports 1–1023 in the configuration are skipped and no listen is attempted.

## Top-level Entries

### Proxy Ports

The top-level `port`, `socks-port`, `mixed-port`, `redir-port` and `tproxy-port` declare fixed proxy ports; see [Proxy Ports](./port.md) for their behavior.

### TUN

The top-level `tun` declares a virtual network interface inbound; see [TUN](./tun.md).

### Listeners

`listeners` can declare multiple inbounds at once. Each inbound can specify its own protocol type, listen address and port, and can also use common fields such as `rule` and `proxy`.

```{.yaml linenums="1"}
listeners:
  - name: socks5-in-1
    type: socks
    port: 10808
    # listen: 0.0.0.0 # listens on all addresses by default
    # rule: sub-rule-name1 # sub-rule to use; uses rules when empty
    # proxy: proxy # when non-empty, hands this inbound's traffic directly to the named outbound
    # udp: false # default true
```

See [Listener Common Fields](./listeners/index.md) for the meaning of these common fields.

## Listener Types {#listener-types}

### [HTTP](./listeners/http.md)

### [SOCKS](./listeners/socks.md)

### [Mixed](./listeners/mixed.md)

### [Redirect](./listeners/redirect.md)

### [TProxy](./listeners/tproxy.md)

### [Tunnel](./listeners/tunnel.md)

### [Shadowsocks](./listeners/ss.md)

### [VMess](./listeners/vmess.md)

### [VLESS](./listeners/vless.md)

### [Trojan](./listeners/trojan.md)

### [AnyTLS](./listeners/anytls.md)

### [Snell](./listeners/snell.md)

### [Mieru](./listeners/mieru.md)

### [TUIC v4](./listeners/tuic-v4.md)

### [TUIC v5](./listeners/tuic-v5.md)

### [Hysteria2](./listeners/hysteria2.md)

### [Hysteria2 Realm](./listeners/hysteria2-realm.md)

### [ShadowQUIC](./listeners/shadowquic.md)

The top-level `tunnels` defines port forwarding; see [Tunnel](../tunnels.md).

## Shortcuts {#shortcuts}

`ss-config`, `vmess-config` and `tuic-server` provide a shorter way to create the corresponding inbounds; traffic entering these entry points is handled according to the configured `mode`, just like other inbounds.

### ss-config

`ss-config` accepts a single-line URL of the form `scheme://user:key@listen-address:port`. After `@`, several listen addresses can be separated by commas; "user" here is actually the cipher method, and "key" is the password.

### vmess-config

`vmess-config` uses the same URL form `scheme://user:key@listen-address:port`, and the listen addresses can likewise be written separated by commas; here "user" is the username and "key" is the UUID.

```{.yaml linenums="1"}
ss-config: ss://2022-blake3-aes-256-gcm:vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg=@:23456
vmess-config: vmess://1:9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68@:12345

tuic-server:
  enable: true
  listen: 127.0.0.1:10443 # multiple addresses can be given, separated by commas
  token: # TUIC v4
    - TOKEN
  # users: # TUIC v5; can be configured together with token
  #   00000000-0000-0000-0000-000000000000: PASSWORD-0
  #   00000000-0000-0000-0000-000000000001: PASSWORD-1
  certificate: ./server.crt
  private-key: ./server.key
  congestion-controller: bbr
  # cwnd: 0 # initial BBR congestion window (packets); 0 uses the default 32
  max-idle-time: 15000
  authentication-timeout: 1000
  alpn:
    - h3
  max-udp-relay-packet-size: 1500
```
### tuic-server


`tuic-server` supports the fields `enable`, `listen`, `token`, `users`, `certificate`, `private-key`, `congestion-controller`, `cwnd`, `max-idle-time`, `authentication-timeout`, `alpn` and `max-udp-relay-packet-size`.
It does not accept `client-auth-type`, `client-auth-cert`, `bbr-profile` and `mux-option`; in addition, if `enable: true` and `ech-key` is non-empty, the entire `tuic-server` entry point is skipped.

The entry point is created only when `enable: true`; it stays disabled when `enable` is `false` or omitted.
