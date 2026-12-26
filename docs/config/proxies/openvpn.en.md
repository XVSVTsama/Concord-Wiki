# OpenVPN

```{.yaml linenums="1"}
proxies:
  - name: "openvpn"
    type: openvpn
    server: vpn.example.com
    port: 1194
    proto: udp
    # auth-user-pass 模式
    username: "user"
    password: "pass"
    # 证书模式 (与上方二选一)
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

[Common Fields](./index.md)

## server

Required; specifies the address of the OpenVPN server.

## port

Required; the port the OpenVPN server listens on.

## proto

Transport protocol used; can be `udp`, `udp4`, `tcp`, `tcp-client`, `tcp4`, or `tcp4-client`, default `udp`.

## username

Username provided when using `auth-user-pass` authentication.

## password

Password provided when using `auth-user-pass` authentication.

!!! note
    `cert` and `key` must appear as a pair: either provide both or neither; if both are omitted, `username` is required. `username`/`password` and a client certificate are not mutually exclusive and can be configured together.

## ca

Required; the CA certificate PEM inlined in the configuration.

The server certificate is verified using only `ca`; host name verification is not performed and SNI is not sent.

## cert

Inlined client certificate PEM.

## key

Inlined client private key PEM.

## tls-auth

Only one of this option, `tls-crypt`, and `tls-crypt-v2` may be chosen.

## key-direction

Used when `tls-auth` is configured; can be `"1"` or `"0"`. Omitting it or writing an empty string means bidirectional mode (`bidirectional`).

## tls-crypt

Cannot be enabled together with `tls-auth` or `tls-crypt-v2`.

## tls-crypt-v2

Cannot be enabled together with `tls-auth` or `tls-crypt`.

## ping

Interval for sending keepalive pings, in seconds. When a non-zero value is filled in, this field is used; when unset or `0`, a non-zero value issued by the server is used; if neither side provides one, keepalive is disabled.

## ping-restart

How many seconds without receiving data before reconnecting, in seconds. When this field is non-zero, it takes precedence; when unset or `0`, the non-zero value issued by the server is followed; if both are missing, this mechanism is disabled.

## peer-info

A set of peer-info key-value pairs sent to the server with the handshake. `IV_VER` may override the program's built-in value; `IV_PROTO` and `IV_CIPHERS` use only built-in values, so custom entries with the same names are removed; when `comp-lzo` is enabled, `IV_LZO` likewise keeps the built-in value. The remaining keys are appended after sorting by name, so the server can decide whether to allow the connection based on peer-info.

## tran-window

How many seconds the old data key can be retained after rekey completes; default `3600` seconds.

If explicitly set to `0`, the old key becomes invalid immediately.

## handshake-timeout

Handshake timeout in seconds; default `0`. A value of `0` means no separate limit; the wait duration is determined by the outer connection's timeout.

## dev

Type of virtual network interface; can be `tun` or left empty, default `tun`.

## cipher

Encryption algorithm used by the data channel; default `AES-128-GCM`.

Allowed values are `AES-128-GCM`, `AES-192-GCM`, `AES-256-GCM`, `AES-128-CBC`, `AES-192-CBC`, `AES-256-CBC`, and `CHACHA20-POLY1305`; the shorthand `AES-CBC` is treated as `AES-128-CBC`.

## data-ciphers

Negotiation list of ciphers available for the data channel; it can be written as a string array or as a colon-separated string. The list is sent to the server via `IV_CIPHERS`, then intersected with the list issued by the server, and the first matching item is used.

## data-ciphers-fallback

Fallback cipher used when negotiation produces no result.

## auth

Data integrity check algorithm; can be `MD5`, `SHA1`, `SHA256`, `SHA384`, or `SHA512`, default `SHA256`. This algorithm is used both when the data channel uses a CBC cipher and when `tls-auth` computes its HMAC.

## comp-lzo

Data compression handling: `yes` and `adaptive` mean enabled, and any other value (including `no`) means disabled. When enabled, only LZO-compressed packets are received, and the sender does not compress data.

## udp

OpenVPN nodes enable UDP by default, so it need not be filled in separately; whether UDP or TCP is actually used is determined by `proto`.

## mtu

Tunnel MTU; default `1500`. Values outside the 1280–65495 range are clamped to the boundary.

## ip-stack

IP stack-related settings.

### ip-stack.congestion-controller

Congestion control algorithm for TCP connections inside the tunnel; can be `cubic`, `reno`, or `bbr`, default `cubic`; when written as `bbr3`, it runs as `cubic`.

## dialer-proxy

Makes the OpenVPN connection go out through the specified outbound proxy or proxy group; fill in their `name`.

## remote-dns-resolve

When enabled, destination domain names are resolved by the tunnel's `dns` servers instead; disabled by default, and has no effect when `dns` is empty.

## dns

List of DNS servers used for remote resolution (string array); effective when `remote-dns-resolve: true`.

Accepts bare IPs, `IP:port`, and addresses prefixed with `udp://` or `tcp://`; unrecognized entries are skipped with a warning, and the node is rejected if no usable server remains.
