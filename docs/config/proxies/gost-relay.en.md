# <span class="concord-new-title">Gost relay</span> <span class="concord-new-badge">✦ New in Concord</span> {#gost-relay}

Supports TCP and destination-bound UDP.

```{.yaml linenums="1"}
proxies:
- name: "gost-relay"
  type: gost-relay
  server: server
  port: 443
  # username: username
  # password: "password"
  # forward: false
  # mux: false
  # tls: true
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # client-fingerprint: chrome
  # udp: true
```

[Common fields](./index.md)

The server must have `nodelay: true` enabled so that CONNECT is answered before application data.

When `mux` is enabled, the server must set `mux.version: 1`.

## username / password

Username and password for relay authentication.

## <span class="concord-new-field">forward</span>

Forwarding mode, disabled by default. When enabled, the connection carries no destination address; the server decides the destination according to its forwarding configuration.

## <span class="concord-new-field">mux</span>

Enables smux v1 multiplexing on each connection. Disabled by default.

## tls

Enables TLS around the relay connection. Disabled by default.

For TLS fields, see [TLS configuration](./tls.md): `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`, `client-fingerprint`.

## udp

Carries UDP (destination-bound UDP sessions). Disabled by default.
