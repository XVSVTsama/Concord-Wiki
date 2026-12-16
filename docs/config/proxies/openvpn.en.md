# OpenVPN

```{.yaml linenums="1"}
proxies:
  - name: "openvpn"
    type: openvpn
    server: vpn.example.com
    port: 1194
    proto: udp
    # auth-user-pass mode
    username: "user"
    password: "pass"
    # certificate mode (alternative to the above)
    # cert: |
    #   -----BEGIN CERTIFICATE-----
    #   ...
    #   -----END CERTIFICATE-----
    # key: |
    #   -----BEGIN PRIVATE KEY-----
    #   ...
    #   -----END PRIVATE KEY-----
    # tls-auth: |
    #   -----BEGIN OpenVPN Static key V1-----
    #   ...
    #   -----END OpenVPN Static key V1-----
    # key-direction: "1"
    ca: |
      -----BEGIN CERTIFICATE-----
      MIIB...example
      -----END CERTIFICATE-----
    # tls-crypt: |
    #  -----BEGIN OpenVPN Static key V1-----
    #  ...
    #  -----END OpenVPN Static key V1-----
    # tls-crypt-v2: |
    #  -----BEGIN OpenVPN tls-crypt-v2 client key-----
    #  ...
    #  -----END OpenVPN tls-crypt-v2 client key-----
    # peer-info:
    #   IV_HWADDR: "52:54:00:ff:72:87"
    #   UV_DEVICE_ID: "laptop-001"
    # ping: 10
    # ping-restart: 60
    # tran-window: 3600
    # handshake-timeout: 30
    # dev: tun
    # cipher: AES-128-GCM
    # data-ciphers: [AES-256-GCM, AES-128-GCM]
    # data-ciphers-fallback: AES-128-CBC
    # auth: SHA256
    # comp-lzo: "no"
    udp: true
    # mtu: 1500
    # ip-stack:
    #   congestion-controller: cubic
    # dialer-proxy: "ss1"
    # remote-dns-resolve: true
    # dns: [ 1.1.1.1, 8.8.8.8 ]

```

[Common fields](./index.md)

## server

Required. OpenVPN server address.

## port

Required. OpenVPN server port.

## proto

Transport protocol: `udp`, `udp4`, `tcp`, `tcp-client`, `tcp4`, or `tcp4-client`. Default: `udp`.

## username / password

Username and password required for the `auth-user-pass` authentication mode.

!!! note
    `cert` and `key` must be set together or omitted together; when omitted, `username` must be set. `username`/`password` can also be set together with a certificate.

## ca

Required. Inline CA certificate PEM content, which can be copied from the `<ca>` tag of an `.ovpn` file.

The server certificate is verified only against `ca`; the hostname is not verified and no SNI is sent.

## cert

Inline client certificate PEM content, which can be copied from the `<cert>` tag of an `.ovpn` file.

## key

Inline client private key PEM content, which can be copied from the `<key>` tag of an `.ovpn` file.

## tls-auth

Copied from the `<tls-auth>` tag of an `.ovpn` file. Mutually exclusive with `tls-crypt` and `tls-crypt-v2`.

## key-direction

Set when using `tls-auth`: `"1"` or `"0"`. Unset or an empty string means bidirectional mode (`bidirectional`).

## tls-crypt

TLS encryption key. Copied from the `<tls-crypt>` tag of an `.ovpn` file; the tags need not be kept. Mutually exclusive with `tls-auth` and `tls-crypt-v2`.

## tls-crypt-v2

Client key copied from the `<tls-crypt-v2>` tag of an `.ovpn` file; the tags need not be kept. Mutually exclusive with `tls-auth` and `tls-crypt`.

## ping

Keepalive ping interval, in seconds. A non-zero value set here takes precedence; if unset or `0`, the non-zero value pushed by the server is used. If neither is present, it is not enabled.

## ping-restart

How long without received data before the connection is restarted, in seconds. A non-zero value set here takes precedence; if unset or `0`, the non-zero value pushed by the server is used. If neither is present, it is not enabled.

## peer-info

peer-info key-value pairs passed through to the server. `IV_VER` overrides the built-in value; `IV_PROTO`/`IV_CIPHERS` keep their built-in values and same-named entries are filtered out; with `comp-lzo` enabled, `IV_LZO` likewise keeps its built-in value. Remaining keys are appended in name order. The server can use peer-info for admission decisions.

## tran-window

Number of seconds the old data key is kept after rekeying. Default: `3600` seconds.

Explicitly setting `0` means it expires immediately.

## handshake-timeout

Handshake timeout. Default: `0` seconds. `0` means only the outer connection timeout applies.

## dev

Virtual network interface type: `tun` or empty. Default: `tun`.

## cipher

Data channel encryption method. Default: `AES-128-GCM`.

Supported values: `AES-128-GCM`, `AES-192-GCM`, `AES-256-GCM`, `AES-128-CBC`, `AES-192-CBC`, `AES-256-CBC`, `CHACHA20-POLY1305`. `AES-CBC` is treated as `AES-128-CBC`.

## data-ciphers

Data channel cipher negotiation list: an array of strings, or a colon-separated string. Sent to the server via IV_CIPHERS; the first match in the intersection with the server-pushed list is used.

## data-ciphers-fallback

Fallback cipher when negotiation fails (corresponding to `--data-ciphers-fallback`).

## auth

Data authentication algorithm: `MD5`, `SHA1`, `SHA256`, `SHA384`, or `SHA512`. Default: `SHA256`. Used by the data channel with CBC ciphers and by the `tls-auth` HMAC.

## comp-lzo

Data compression method. `yes`/`adaptive` enable it; any other value (including `no`) disables it. When enabled, LZO-compressed packets are received, but sent packets are not compressed.

## udp

UDP is enabled by default and need not be set; the transport protocol is determined by `proto`.

## mtu

Tunnel MTU. Default: `1500`. A set value is clamped to 1280–65495.

## ip-stack

IP stack configuration.

### ip-stack.congestion-controller

TCP congestion control algorithm inside the tunnel: `cubic`, `reno`, or `bbr`. Default: `cubic`. `bbr3` runs as `cubic`.

## dialer-proxy

The `name` of an outbound proxy or proxy group; when set, the OpenVPN connection is made through that outbound.

## remote-dns-resolve

When enabled, target domains are resolved through the `dns` servers inside the tunnel. Disabled by default. Has no effect when `dns` is empty.

## dns

DNS servers used for remote resolution (array of strings); effective when `remote-dns-resolve: true`.

Only plain UDP/TCP servers are accepted: a bare IP, IP:port, or a `udp://`/`tcp://` address. Unsupported entries are silently skipped; the remaining entries are still used.
