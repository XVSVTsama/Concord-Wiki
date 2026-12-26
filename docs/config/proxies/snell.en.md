# Snell

```{.yaml linenums="1"}
proxies:
- name: "snell"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # userkey: per-user-client-id # v6 only; sent as the Snell ClientID
  # version: 4 # support 1/2/3/4/5/6
  # udp: true # support UDP on version 3/4/5/6
  # reuse: false # v4/5/6 only
  # mode: default # v6 only, default / unshaped / unsafe-raw, must match the server
  # obfs-opts:
  #   mode: http # http/tls/shadow-tls/jls
  #   host: bing.com

- name: "snell-shadow-tls"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # version: 4
  # udp: true
  # reuse: false
  # client-fingerprint: chrome
  obfs-opts:
     mode: shadow-tls
     host: bing.com
     password: "shadow_tls_password"
     version: 2
     alpn: ["h2"]
     # fingerprint: xxxx
     # skip-cert-verify: true
     # name-cert-verify: example.com
     # certificate: cert.pem
     # private-key: key.pem

- name: "snell-jls"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # version: 4
  # client-fingerprint: chrome
  obfs-opts:
    mode: jls
    host: bing.com
    username: jls-user
    password: "jls_password"

```

[Common Fields](./index.md)

## psk

Required; the pre-shared key for Snell. When using v6, its length must be between 12 and 255 bytes.

## userkey

Supported only in v6; serves as the Snell client identifier (ClientID), up to 255 bytes. It is sent with the connection so the server can distinguish different users.

## version

Snell protocol version; can be `1`, `2`, `3`, `4`, `5`, or `6`, default `1`. Only v3 and later (v3/4/5/6) can carry UDP, and the common `udp` field must also be set to `true`.

## reuse

Available for v4/5/6; when enabled, uses the CONNECT_V2 reuse frame format. Disabled by default; even when enabled, each connection is still newly established.

## mode

v6 only; can be `default`, `unshaped`, or `unsafe-raw`, default `default`; the configuration must match the server.

## client-fingerprint

Client TLS fingerprint used in the `shadow-tls` or `jls` obfuscation handshake; see [TLS Configuration](./tls.md#client-fingerprint) for the values.

## obfs-opts

Controls the obfuscation layer of Snell.

### obfs-opts.mode

Snell obfuscation method; can be `http`, `tls` (requires `version` to be 1–5), `shadow-tls`, or `jls`; if not filled in, obfuscation is not enabled.

### obfs-opts.host

Domain name used for obfuscation; default `bing.com`. When the mode is `shadow-tls` or `jls`, it indicates the target domain of the handshake and must be filled in explicitly.

### obfs-opts.password

Password for the obfuscation layer, used only when `mode` is `shadow-tls` or `jls`.

In `shadow-tls` mode it is the ShadowTLS password, and in `jls` mode it is the JLS password, which needs to be paired with `obfs-opts.username`.

### obfs-opts.version

ShadowTLS version; can be `1`, `2`, or `3`, default `2`; only filled in when `mode: shadow-tls`.

### obfs-opts.alpn

ALPN used for the obfuscation handshake (string array), default `[h2, http/1.1]`; applies only to `shadow-tls` and `jls` modes.

### obfs-opts.username

JLS authentication username, needed only when `mode: jls`; the corresponding password is filled in `obfs-opts.password`.

### obfs-opts.fingerprint

Fingerprint used to verify the ShadowTLS handshake certificate, filled in only when `mode: shadow-tls`; see [TLS Configuration](./tls.md) for its meaning.

### skip-cert-verify

Whether to let the ShadowTLS handshake skip certificate verification, filled in only when `mode: shadow-tls`; see [TLS Configuration](./tls.md) for its meaning.

### name-cert-verify

Option for verifying the certificate name during the ShadowTLS handshake, filled in only when `mode: shadow-tls`; see [TLS Configuration](./tls.md) for its meaning.

### certificate

Client certificate used in the ShadowTLS handshake, filled in only when `mode: shadow-tls`; see [TLS Configuration](./tls.md) for its meaning.

### private-key

Client private key used in the ShadowTLS handshake, filled in only when `mode: shadow-tls`; see [TLS Configuration](./tls.md) for its meaning.
