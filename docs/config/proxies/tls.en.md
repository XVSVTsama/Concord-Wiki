# TLS Configuration

This page summarizes the TLS options that each protocol node can configure. The fields a protocol supports and the key SNI uses (`sni` or `servername`) are described on each protocol page.

```{.yaml linenums="1"}
proxies:
- name: "tls-example"
  type: vless
  server: server
  port: 443
  uuid: uuid
  tls: true
  servername: example.com
  fingerprint: xxx
  alpn:
  - h2
  - http/1.1
  skip-cert-verify: true
  # name-cert-verify: example.com
  # certificate: cert.pem
  # private-key: key.pem
  client-fingerprint: chrome
  # ech-opts:
  #   enable: true
  #   config: base64_encoded_config
  #   query-server-name: xxx.com
  # reality-opts:
  #   public-key: xxxx
  #   short-id: xxxx
  #   support-x25519mlkem768: true
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
```

## tls

Whether to enable TLS; disabled by default.

The `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `shadowquic`, and `naive` nodes always use TLS and do not need this field; for `vmess`, `vless`, `http`, `socks5`, and `gost-relay`, this field controls whether TLS is enabled.

## sni

The Server Name Indication (SNI) in the TLS handshake. The protocols that use `sni` are `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `http`, `gost-relay`, and `naive`.

When not filled in, the address in `server` is used. The `masque` and `shadowquic` protocols each have their own default for `sni`, described on their protocol pages.

## servername

Also represents the Server Name Indication (SNI), but only `vmess` and `vless` use this field name.

When left empty, the address in `server` is likewise used instead.

## fingerprint

SHA256 fingerprint of the server certificate, used to pin and verify the peer certificate.

* If the fingerprint of the leaf certificate is filled in (that is, the certificate that directly contains the accessed SNI name), only whether the certificate actually returned by the server matches it is checked;
* If the fingerprint of an intermediate or root certificate is filled in, the server certificate chain is checked to see whether it was issued by that certificate, and it is also confirmed to satisfy the SNI/servername name requirements;
* This refers to the fingerprint of the whole certificate, not a fingerprint computed over the public key like HPKP.

## alpn

The Application-Layer Protocol Negotiation (ALPN) list, a string array ordered from highest to lowest priority.

When both ends use ALPN, a common protocol is negotiated from the list; if there is no intersection, the connection cannot be established.

## skip-cert-verify

Skips the regular verification of the server certificate; disabled by default. Even when skipping is enabled, as long as `fingerprint` or `name-cert-verify` is filled in, the corresponding pinning verification or name verification is still performed.

## name-cert-verify

Only changes the comparison target of DNSName in the certificate and does not affect SNI.

## certificate

Client certificate, which can be written as PEM text or given as a certificate file path; configuring it together with `private-key` enables mutual TLS (mTLS).

## private-key

Client private key, likewise PEM text or a file path; when provided together with `certificate`, mutual TLS (mTLS) is enabled.

## client-fingerprint

Client TLS fingerprint (based on uTLS), making the ClientHello imitate the style of a real browser.

Allowed values include `chrome`, `firefox`, `safari`, `ios`, `android`, `edge`, `360`, `qq`, `chrome120`, `firefox120`, `safari16`, `random`, and `none`; when `random` is selected, a browser fingerprint is chosen at random according to weights.

The legacy names `chrome_psk`, `chrome_psk_shuffle`, `chrome_padding_psk_shuffle`, `chrome_pq`, and `chrome_pq_psk` are all handled as `chrome`, while `randomized` is equivalent to `random`.

This setting applies to `vmess`, `vless`, `trojan`, `anytls`, and `gost-relay`, and within `ss` and `snell` it applies to the handshakes of the `shadow-tls`/`jls` plugins. For QUIC nodes such as `hysteria`, `hysteria2`, and `tuic`, it is ignored when filled in, as it only acts on the TCP TLS handshake. The fingerprint of `naive` is fixed to Chrome.

## reality-opts {#reality-opts}

REALITY-related settings. As long as this item is configured and its `public-key` is non-empty, REALITY is enabled; it applies to `vmess`, `vless`, and `trojan`. When a node uses the `ws` or `httpupgrade` transport with TLS enabled and neither `shadow-tls-opts` nor `jls-opts` set, `reality-opts` is ignored as in mihomo and noted at `info`, and the node connects with plain TLS; without TLS, or with `shadow-tls-opts` or `jls-opts` set as well, the node fails to build.

### reality-opts.public-key

Written inside `reality-opts`; fill in the public key paired with the server's REALITY private key, 32 bytes encoded in base64url. If written as an empty string, REALITY silently stays disabled and a regular TLS connection is used.

### reality-opts.short-id

One of the short ids configured on the server; must be a hexadecimal string of even length and no more than 16 characters.

### reality-opts.support-x25519mlkem768

Whether to enable X25519MLKEM768 key exchange; disabled by default.

## ech-opts

Encrypted Client Hello-related configuration.

Supported node types are `vmess`, `vless`, `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, and `naive`; for `ss`, the ECH configuration of `v2ray-plugin` and `gost-plugin` is written inside `plugin-opts`.

### ech-opts.enable

Whether to perform ECH; disabled by default.

### ech-opts.config

Base64-encoded ECH configuration, decoded with Go's `StdEncoding` rules (ignoring `\r` and `\n` and allowing non-zero trailing padding bits). When left empty, it is queried externally through HTTPS records in DNS.

If the server rejects ECH and provides `retry_configs`, the client tries once more with that list, over both TCP and QUIC and for each server address dialed. The list is adopted only if the server's outer certificate verifies for the ECH config's `public_name` with the default roots; `skip-cert-verify`, `name-cert-verify` and `fingerprint` do not apply to that rejected handshake. A Hysteria2 `realm-opts` node uses the list from its next dial.

### ech-opts.query-server-name

When automatically querying the ECH configuration, which domain's record to request from DNS.

## shadow-tls-opts

ShadowTLS-related configuration, available for `vmess`, `vless`, `trojan`, and `anytls`.

ShadowTLS's SNI is taken directly from the node's own `sni`/`servername`, while the node's certificate verification and fingerprint options are used to constrain the handshake target. If neither `password` nor `version` is filled in, it is not enabled.

### shadow-tls-opts.version

ShadowTLS version; can be `1`, `2`, or `3`, default `2`.

### shadow-tls-opts.password

Password used by ShadowTLS.

## jls-opts

JLS-related configuration, available for `vmess`, `vless`, `trojan`, and `anytls`.

JLS's SNI also reuses the node's own `sni`/`servername`. `username` and `password` need to be provided together or both left empty; when neither is filled in, JLS is not enabled.

### jls-opts.username

Username used for JLS authentication.

### jls-opts.password

Password used for JLS authentication.
