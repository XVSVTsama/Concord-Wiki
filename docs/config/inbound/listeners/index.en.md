# Listener Common Fields

Each entry in `listeners` is an inbound, started and stopped by the host.
Ports that fail to bind are recorded and retried on the next reload; the other ports keep serving.

```{.yaml linenums="1"}
listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    listen: 0.0.0.0
    routing-mark: 0
    rule: sub-rule-1
    proxy: proxy
```

## name

Inbound name, required and must be unique. It can be matched by `IN-NAME` in [inbound rules](../../rules/index.md#in-name).
The inbound type and user can be matched with `IN-TYPE` and `IN-USER` respectively.

## type

Inbound type, required. See [Inbound Configuration](../index.md#listener-types) for the available types.

## listen

Listen address, an IP literal. Default `0.0.0.0` (all addresses). The top-level `allow-lan` does not narrow a Listener's listen scope.

## port

Listen port. Single ports and port-range notation are supported, such as `200,302` and `401-429`; each of multiple ports opens its own listener.
When omitted or `0`, the system chooses the port.

## routing-mark

Set routing-mark on the listening socket; Linux and Android only, default `0` (not set).

## rule

Use a [sub-rule](../../sub-rule.md) as this inbound's matching rules. When empty, [`rules`](../../rules/index.md) is used.
An error occurs if the sub-rule name does not exist.

## proxy

Hand this inbound's traffic directly to the named [outbound proxy](../../proxies/index.md) or [proxy group](../../proxy-groups/index.md).
When empty, matching follows `rules` (or the sub-rule named by `rule`).

!!! warning ""
    When `proxy` is non-empty, the `proxy` name here must be valid, otherwise an error occurs.

## TLS Fields {#tls}

VMess, VLESS, Trojan, AnyTLS, Hysteria2, Hysteria2 Realm and TUIC can be configured with TLS: 

```{.yaml linenums="1"}
certificate:./server.crt # certificate PEM text, or a certificate path inside the home directory
private-key:./server.key # private key PEM text, or a private key path inside the home directory
client-auth-type: "" # "" / request / require-any / verify-if-given / require-and-verify
client-auth-cert:./client-ca.crt # client CA certificate PEM text, or a path inside the home directory
ech-key: | # ECH key, PEM text or a path inside the home directory
  -----BEGIN ECH KEYS-----
...
  -----END ECH KEYS-----
```

* TLS is enabled only when both `certificate` and `private-key` are set.
  Paths must be inside the home directory; files are reloaded automatically when they change.
* `client-auth-type` and `client-auth-cert` are the mTLS settings.
  When `client-auth-cert` is non-empty and `client-auth-type` is empty, `none` or unrecognized, it is treated as `require-and-verify` (require and verify the client certificate).
* `ech-key` applies to VMess, VLESS, Trojan, AnyTLS and Hysteria2 Realm.
  Enabling it requires both `certificate` and `private-key`, and the certificate must cover the `public_name` in the ECH configuration. The key uses the X25519 HPKE KEM.
* Hysteria2 and TUIC always use TLS; when `certificate` and `private-key` are omitted, a self-signed certificate is generated automatically and kept across reloads.

## Security Wrappers {#security}

The following wrappers are mutually exclusive with plain TLS; a Listener can enable only one of them: 

* `reality-config`: applies to VMess, VLESS and Trojan; see the examples on each protocol page for its fields.
* `shadow-tls`: applies to Shadowsocks, Snell, VMess, VLESS, Trojan and AnyTLS; supports v1 / v2 / v3.
* `jls-config`: applies to Shadowsocks, Snell, VMess, VLESS, Trojan and AnyTLS.
  Connections that fail JLS authentication fall back to `dest`.

```{.yaml linenums="1"}
shadow-tls:
  enable: true
  version: 3 # 1 / 2 / 3
  # password: shadow-tls-password # v2 setting
  users: # v3 setting, at least one
    - name: shadow-tls-user
      password: shadow-tls-password
  handshake:
    dest: www.example.com:443
    # proxy: "" # which outbound connects to the handshake target
  # handshake-for-server-name: # v2 / v3: handshake target per SNI
  #   example.com:
  #     dest: example.com:443
  # strict-mode: false
  # wildcard-sni: "" # authed / all
jls-config:
  enable: true
  users: # at least one
    - username: jls-user
      password: jls-password
  dest: www.example.com:443 # fallback target for unauthenticated connections
  # sni: www.example.com # derived from dest when empty
  # alpn: [h2, http/1.1] # default [h2, http/1.1]
  # proxy: "" # which outbound connects to the fallback target
  # rate-limit: 0 # fallback forwarding rate limit in bit/s, 0 means unlimited
```

`wildcard-sni: all` in `shadow-tls` lets anyone forward through this inbound to port 443 of any host; `authed` is recommended.

## Transport Fields {#carriers}

VMess, VLESS and Trojan can be configured with a transport: 

* `ws-path`: non-empty enables WebSocket; the value is the path.
* `grpc-service-name`: non-empty enables gRPC; the value is the service name.

VLESS can also be configured with `xhttp-config`; see [VLESS](./vless.md).

## mux-option {#mux}

Shadowsocks, VMess, VLESS, Trojan, TUIC, Hysteria2 and ShadowQUIC can be configured with sing-mux: 

```{.yaml linenums="1"}
mux-option:
  padding: true
  brutal:
    enabled: true
    up: 1000 # Mbps by default; "100 Mbps" etc. also accepted
    down: 1000
```

sing-mux connections are accepted even without `mux-option`. With `padding: true`, clients are required to pad.

`brutal` is available only on Linux and Android and requires the kernel to load the tcp-brutal module.

## Unsupported Options

Setting any of the following options makes the whole Listener not serve. That Listener is skipped with a warning, and the rest of the configuration loads as usual: 

* `http`, `socks` or `mixed` with `certificate` and `private-key` enabling TLS, or with `reality-config`.
* `tuic` or `hysteria2` with `ech-key`. The same applies to the top-level `tuic-server`.
* Enabling `res-tls`, `tlsmirror-config`, `mkcp-config`, `mekya-config` or `kcp-tun`.
