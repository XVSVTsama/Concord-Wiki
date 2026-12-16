# TLS Configuration

TLS fields available to protocol nodes. Whether a field is available, and the SNI field name (`sni` or `servername`), depend on the protocol; see the example on each protocol page.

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

Enables TLS. Disabled by default.

`trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `shadowquic`, and `naive` force TLS on, so there is no need to set it. For `vmess`, `vless`, `http`, `socks5`, and `gost-relay`, this field toggles it.

## sni / servername

Server Name Indication (SNI). `vmess` and `vless` use `servername`; `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `http`, `gost-relay`, and `naive` use `sni`. `socks5` does not use this field.

When empty, the `server` address is used. `masque` and `shadowquic` have their own defaults for `sni`; see their protocol pages.

## fingerprint

The SHA256 fingerprint of the server certificate, pinning verification to that certificate. It can be obtained with the following command:

```bash
openssl x509 -noout -fingerprint -sha256 -inform pem -in yourcert.pem
```

!!! warning

    * When the fingerprint of a leaf certificate (the certificate containing the SNI name) is given, only whether the certificate sent by the server matches that fingerprint is verified
    * When the fingerprint of an intermediate or root certificate is given, whether the server certificate chain is issued by that certificate and satisfies the SNI/servername requirement is verified
    * This is the fingerprint of the full certificate, not the HPKP certificate public-key fingerprint

## alpn

The Application-Layer Protocol Negotiation list (an array of strings), in order of preference.

When both sides support ALPN, one protocol is selected from the list; if there is no common protocol, the connection fails. `http`, `socks5`, `gost-relay`, and `naive` nodes do not use this field.

See [Application-Layer Protocol Negotiation](https://en.wikipedia.org/wiki/Application-Layer_Protocol_Negotiation)

## skip-cert-verify

Skips certificate verification. Disabled by default. When `fingerprint` or `name-cert-verify` is set, the corresponding pinning verification / name verification is still performed.

## name-cert-verify

Changes only the target of the certificate DNSName verification; it does not change the SNI.

## certificate

The client certificate, as PEM text or a certificate file path. When set together with `private-key`, mTLS is enabled. `naive` does not support this field.

## private-key

The client private key, as PEM text or a private-key file path. When set together with `certificate`, mTLS is enabled. `naive` does not support this field.

## client-fingerprint

The client TLS fingerprint (uTLS), simulating a browser's ClientHello.

Possible values: `chrome`/`firefox`/`safari`/`ios`/`android`/`edge`/`360`/`qq`/`chrome120`/`firefox120`/`safari16`/`random`/`none`. `random` selects a browser fingerprint at random by weight.

The legacy names `chrome_psk`, `chrome_psk_shuffle`, `chrome_padding_psk_shuffle`, `chrome_pq`, and `chrome_pq_psk` are treated as `chrome`, and `randomized` is treated as `random`.

Applies to `vmess`, `vless`, `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, and `gost-relay`, as well as the `shadow-tls`/`jls` plugin handshake of `ss` and `snell`. `http`, `socks5`, and `naive` nodes do not use this field (`naive` always uses the Chrome fingerprint).

## reality-opts

REALITY configuration. REALITY is enabled when this is set and `public-key` is non-empty. Applies to `vmess`, `vless`, and `trojan`; it cannot be combined with the `ws`/`httpupgrade` transports.

### reality-opts.public-key

Required. The public key corresponding to the REALITY server private key (32 bytes, base64url-encoded).

### reality-opts.short-id

One of the server's short ids: an even-length hexadecimal string of at most 16 characters.

### reality-opts.support-x25519mlkem768

Supports the X25519MLKEM768 key exchange. Disabled by default.

## ech-opts

ECH (Encrypted Client Hello) configuration.

Applies to `vmess`, `vless`, `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, and `naive`. For the `v2ray-plugin`/`gost-plugin` of `ss`, fill it in inside `plugin-opts`.

### ech-opts.enable

Enables ECH. Disabled by default.

### ech-opts.config

The base64-encoded ECH configuration. When empty, it is obtained by querying the DNS HTTPS record.

When the server rejects ECH and returns `retry_configs`, a TCP connection retries once with that list.

### ech-opts.query-server-name

The domain name used when querying the ECH configuration via DNS.

## shadow-tls-opts

ShadowTLS configuration, applicable to `vmess`, `vless`, `trojan`, and `anytls`.

The node's own `sni`/`servername` is used as the ShadowTLS SNI. The node's certificate verification and fingerprint settings apply to the handshake target. If neither `password` nor `version` is set, it is not enabled.

### shadow-tls-opts.version

The ShadowTLS version. Supported: `1`/`2`/`3`. Default: `2`.

### shadow-tls-opts.password

The ShadowTLS password.

## jls-opts

JLS configuration, applicable to `vmess`, `vless`, `trojan`, and `anytls`.

The node's own `sni`/`servername` is used as the JLS SNI. `username` and `password` must both be set or both be omitted; when omitted, it is not enabled.

### jls-opts.username

The JLS username.

### jls-opts.password

The JLS password.
