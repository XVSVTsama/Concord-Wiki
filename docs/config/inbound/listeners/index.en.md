# Listener Common Fields

Each element in `listeners` represents an inbound, started and stopped by the host.
When binding a port fails, the failure is recorded and retried on the next reload; other ports in the same configuration are unaffected and keep serving.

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

Inbound name; required and must not repeat within the same configuration. Rules can match it with `IN-NAME` (see [inbound rules](../../rules/index.md#in-name)); in addition, `IN-TYPE`, `IN-USER` and `IN-PORT` match the inbound type, username and port respectively.

## type

Protocol type; required. Available values are listed in [Inbound Configuration](../index.md#listener-types).

## listen

IP address to listen on; must be an IP literal. Defaults to `0.0.0.0` when omitted; the top-level `allow-lan` does not narrow the listen scope of a named Listener.

## port

Listen port; a single number or port ranges can be written, such as `200,302` and `401-429`; multiple ports each get their own listener.
When the field is omitted or written as `0`, the system chooses the port.

## routing-mark

Sets routing-mark on the listening socket. Supported only on Linux and Android; default `0` means not set.

## rule

The specified [sub-rule](../../rules/sub-rule.md) is used as the matching rules of this inbound; when empty, [`rules`](../../rules/index.md) is used.

## proxy

The traffic of this inbound is handed directly to the specified [outbound proxy](../../proxies/index.md) or [proxy group](../../proxy-groups/index.md), without going through rule matching.
When empty, traffic is matched by `rules`, or by the sub-rule specified by `rule`.


## TLS {#tls}

VMess, VLESS, Trojan, AnyTLS, Hysteria2, Hysteria2 Realm and TUIC can all be configured with TLS:

```{.yaml linenums="1"}
certificate: ./server.crt # certificate PEM text, or a certificate path inside the home directory
private-key: ./server.key # private key PEM text, or a private key path inside the home directory
client-auth-type: "" # "" / request / require-any / verify-if-given / require-and-verify
client-auth-cert: ./client-ca.crt # client CA certificate PEM text, or a path inside the home directory
ech-key: | # ECH key, PEM text or a path inside the home directory
  -----BEGIN ECH KEYS-----
  ...
  -----END ECH KEYS-----
```

### certificate

The certificate can be PEM text or a file path inside the home directory; the path must stay inside the home directory, and changes to the file are reloaded automatically.
TLS is enabled only when both `certificate` and `private-key` are present. With only one of them written, TCP-type Listeners fall back to serving without TLS; if client certificate authentication is actually enabled or `ech-key` is supplied at the same time, the inbound is skipped. For Hysteria2 and TUIC, writing only one of them does not trigger automatic self-signed certificate generation, and the inbound cannot start.

### private-key

The private key can be PEM text or a file path inside the home directory; the path must be inside the home directory, and changes to the file are reloaded automatically.
Likewise, TLS is enabled only when both `certificate` and `private-key` are set; the rest of the behavior is the same as for `certificate`.

### client-auth-type

The verification mode for client certificates (mTLS); possible values are `""`, `request`, `require-any`, `verify-if-given` and `require-and-verify`.

### client-auth-cert

Client CA certificate as PEM text, or a file path inside the home directory.
When `client-auth-cert` is non-empty while `client-auth-type` is empty, `none` or an unrecognized value, it acts as `require-and-verify`, that is, it requires and verifies the client certificate.

### ech-key

`ech-key` applies to VMess, VLESS, Trojan, AnyTLS and Hysteria2 Realm.
When enabled, both `certificate` and `private-key` must be provided, and the certificate must cover the `public_name` in the ECH configuration. The key uses X25519 HPKE KEM.
TUIC, Hysteria2 and `tuic-server` are QUIC entry points and are skipped when `ech-key` is configured.

### Self-Signed Certificates

Hysteria2 and TUIC always run on TLS; if neither `certificate` nor `private-key` is written, the core automatically generates a self-signed certificate and keeps using it across reloads.

## Security Wrappers {#security}

The following security wrappers are mutually exclusive with plain TLS; a Listener can enable only one of them:

### reality-config

Can be used with VMess, VLESS and Trojan; see the examples on each protocol page for how its fields are written.

### shadow-tls

Can be used with Shadowsocks, Snell, VMess, VLESS, Trojan and AnyTLS; supports versions v1, v2 and v3.

### jls-config

Can be used with Shadowsocks, Snell, VMess, VLESS, Trojan and AnyTLS.
Connections that fail JLS authentication are forwarded to the target specified by `dest`.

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

In `shadow-tls`, `wildcard-sni: all` allows any source to forward through this inbound to port 443 of any host.

## Transport {#carriers}


VMess, VLESS and Trojan all support the following transports:



### ws-path

Non-empty enables WebSocket, and the value is the path; empty leaves it disabled.

### grpc-service-name

Non-empty enables gRPC, and the value is the service name; empty leaves it disabled.


VLESS additionally supports `xhttp-config`; see [VLESS](./vless.md).

## mux-option {#mux}

sing-mux for Shadowsocks, VMess, VLESS and Trojan is controlled by `mux-option`:

```{.yaml linenums="1"}
mux-option:
  padding: true
  brutal:
    enabled: true
    up: 1000 # Mbps by default; "100 Mbps" etc. also accepted
    down: 1000
```

Even without `mux-option`, the inbound still accepts sing-mux connections; setting `padding` to `true` requires clients to pad.

TUIC, Hysteria2 and ShadowQUIC parse `mux-option` but do not use it: these types do not accept sing-mux connections, and neither `padding` nor `brutal` takes effect.

When `brutal.enabled` is set to `true`, the entire inbound is skipped on platforms other than Linux and Android (TUIC, Hysteria2 and ShadowQUIC included); on Linux and Android, the kernel must have loaded the tcp-brutal module first.
