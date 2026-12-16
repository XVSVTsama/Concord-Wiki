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
  #   mode: http # http/tls/shadow-tls/jls(http/tls not available on v6)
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

Required. The Snell pre-shared key. For v6, its length must be 12–255 bytes.

## userkey

v6 only. The Snell client identifier (ClientID), at most 255 bytes. Sent with the connection, used by the server to distinguish users.

## version

The Snell version. Possible values: `1`/`2`/`3`/`4`/`5`/`6`. Default: `1`. Only v3/4/5/6 support UDP, and the common field `udp: true` must also be set.

## reuse

Optional for v4/5/6. Enables the CONNECT_V2 connection-reuse frame format. Disabled by default. Each connection is still newly established.

## mode

v6 only. Possible values: `default`/`unshaped`/`unsafe-raw`. Default: `default`. It must match the server.

## client-fingerprint

The client TLS fingerprint used in the `shadow-tls`/`jls` obfuscation handshake; see [TLS Configuration](./tls.md#client-fingerprint) for the values.

## obfs-opts

Snell obfuscation settings.

### obfs-opts.mode

The Snell obfuscation mode. Possible values: `http`/`tls`/`shadow-tls`/`jls`. If not set, no obfuscation is used. `http`/`tls` are not available on v6.

### obfs-opts.host

The obfuscation domain name. Default: `bing.com`. For `shadow-tls`/`jls`, it is the handshake target domain name and must be set.

### obfs-opts.password

The obfuscation password; set only when `mode: shadow-tls`/`jls`.

For `shadow-tls` it is the ShadowTLS password; for `jls` it is the JLS password, used together with `obfs-opts.username`.

### obfs-opts.version

The ShadowTLS version. Possible values: `1`/`2`/`3`. Default: `2`. Set only when `mode: shadow-tls`.

### obfs-opts.alpn

The handshake ALPN (an array of strings). Default: `[h2, http/1.1]`. Set only when `mode: shadow-tls`/`jls`.

### obfs-opts.username

The JLS username; set only when `mode: jls`. The password goes in `obfs-opts.password`.

### obfs-opts.fingerprint / skip-cert-verify / name-cert-verify / certificate / private-key

Certificate verification and the client certificate for the ShadowTLS handshake; set only when `mode: shadow-tls`. For their meanings, see [TLS Configuration](./tls.md).
