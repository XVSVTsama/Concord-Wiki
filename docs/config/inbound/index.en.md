---
description: "Concord inbound settings: how proxy ports, TUN and listener protocol servers receive traffic."
---

# Inbound Configuration

Concord receives traffic through proxy ports, TUN and Listeners. Whether an inbound is reachable from the public internet depends on the listen address, system routing and firewall configuration.

`listeners`, `tunnels` and the shortcuts below are started and stopped by the host.
When run standalone with `concord run`, they open at startup.

On Android, privileged ports 1–1023 in the configuration are skipped.

## Configuration Options

### Proxy Ports

The top-level `port`, `socks-port`, `mixed-port`, `redir-port` and `tproxy-port` suit configurations that only need one fixed set of proxy ports.
See [Proxy Ports](./port.md).

### TUN

The top-level `tun` configuration takes over system traffic; see [TUN](./tun.md).

### Listeners

`listeners` can create multiple inbounds at once. Each inbound can set its own type, listen address, port and common fields such as `rule` and `proxy`.

```{.yaml linenums="1"}
listeners:
  - name: socks5-in-1
    type: socks
    port: 10808
    # listen: 0.0.0.0 # listen on all addresses by default
    # rule: sub-rule-name1 # sub-rule to use; empty uses rules
    # proxy: proxy # non-empty hands this inbound's traffic directly to the named outbound
    # udp: false # default true
```

See [Listener Common Fields](./listeners/index.md).

!!! warning
    `listen: 0.0.0.0` listens on all network interfaces. Inbounds without TLS, such as HTTP, SOCKS and Mixed, should not be exposed directly to the public internet.

## Listener Types {#listener-types}

| Purpose | Types |
|---|---|
| Application proxy | [HTTP](./listeners/http.md), [SOCKS](./listeners/socks.md), [Mixed](./listeners/mixed.md) |
| Transparent proxy | [Redirect](./listeners/redirect.md), [TProxy](./listeners/tproxy.md) |
| Port forwarding | [Tunnel](./listeners/tunnel.md) |
| Encrypted proxy server | [Shadowsocks](./listeners/ss.md), [VMess](./listeners/vmess.md), [VLESS](./listeners/vless.md), [Trojan](./listeners/trojan.md), [AnyTLS](./listeners/anytls.md), [Snell](./listeners/snell.md), [Mieru](./listeners/mieru.md) |
| QUIC / UDP server | [TUIC v4](./listeners/tuic-v4.md), [TUIC v5](./listeners/tuic-v5.md), [Hysteria2](./listeners/hysteria2.md), [Hysteria2 Realm](./listeners/hysteria2-realm.md), [ShadowQUIC](./listeners/shadowquic.md) |

The top-level `tunnels` is an alternative way to write port forwarding; see [Tunnel](../tunnels.md).

## Shortcuts {#shortcuts}

`ss-config`, `vmess-config` and `tuic-server` quickly create the corresponding inbounds; incoming traffic is handled by the configured `mode`, as with other inbounds.

`ss-config` and `vmess-config` use the format `scheme://user:key@listen-address:port`. Multiple listen addresses can be given, separated by commas.

For `ss-config`, the user is the cipher and the key is the password. For `vmess-config`, the user is the username and the key is the UUID.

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
  certificate:./server.crt
  private-key:./server.key
  congestion-controller: bbr
  # cwnd: 0 # initial BBR congestion window (packets), 0 uses the default 32
  max-idle-time: 15000
  authentication-timeout: 1000
  alpn:
    - h3
  max-udp-relay-packet-size: 1500
```

`tuic-server` additionally has `enable` and `listen`; the remaining fields are the same as [TUIC v4](./listeners/tuic-v4.md) / [TUIC v5](./listeners/tuic-v5.md).
However, it has no `client-auth-type`, `client-auth-cert`, `bbr-profile` or `mux-option`.

It does not open when `enable` is `false` or omitted.

!!! note
    Shortcuts suit simple setups. Use `listeners` when more protocol options or separate routing are needed.
