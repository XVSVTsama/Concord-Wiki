# Gost relay {#gost-relay}

Gost relay can carry TCP and also supports transporting UDP sessions bound to their destination addresses.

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

[Common Fields](./index.md)

Answering CONNECT requests before application data arrives requires the server to set `nodelay: true`.

If the client enables `mux`, the server must set `mux.version` to `1`.

## username

Username used for relay authentication.

## password

Password used for relay authentication.

## forward

When enabled, enters forwarding mode (disabled by default): connections no longer carry the destination address, and the actual destination depends on the server's forwarding configuration.

## mux

Multiplexes smux v1 streams over a single connection; disabled by default.

## tls

Wraps the relay connection in TLS; disabled by default.

The available TLS fields are `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`, and `client-fingerprint`; see [TLS Configuration](./tls.md) for details.

## udp

Carries UDP traffic (binding UDP sessions per destination); disabled by default.
