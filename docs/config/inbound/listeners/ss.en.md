# Shadowsocks

```{.yaml linenums="1"}
listeners:
  - name: ss-in
    type: shadowsocks
    port: 10001
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    cipher: 2022-blake3-aes-256-gcm
    password: "vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg="
    # users: # multiple users; the matched username can be used in IN-USER rules
    #   username1: 6NNH4wlU1Sg+r8uILmCzg9qogjbKGDh/RXT7SYwFx1g=
    #   username2: 9x0ZrXIZTB5+nwF4QzF+Rn4KfJ2kchNm74aOYhZ+8Sg=
    udp: true
    # simple-obfs: # TCP only
    #   enable: false # enabled when set to true
    #   mode: http # one of: http, tls
    # shadow-tls: # see "Security Wrappers" under Common Fields
    #   enable: true
    #   version: 3
    #   users:
    #     - name: 1
    #       password: password
    #   handshake:
    #     dest: test.com:443
    # jls-config: # see "Security Wrappers" under Common Fields
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # mux-option: # see "mux-option" under Common Fields
    #   padding: true
```

## [Common Fields](./index.md)

Complete `shadow-tls` and `jls-config` fields are in [Common Fields](./index.md#security); the two are mutually exclusive. UDP traffic is not wrapped by ShadowTLS or JLS.

## Protocol Settings

### cipher

Cipher method, required. Available values:

#### AEAD 2022

`2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305`

#### AEAD

`aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`

#### Stream ciphers

`aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `rc4-md5`, `chacha20-ietf`

#### `none`

### password

Password. For AEAD 2022 methods, the password must be the base64 encoding of a key of the corresponding length: `2022-blake3-aes-128-gcm` requires a 16-byte key, and other AEAD 2022 methods require 32 bytes. Other methods can use any string.

### udp

Whether to enable UDP listening; default `true`.

### users

Multi-user table; entries are written `username: password`; a username that authenticates successfully can be used in `IN-USER` rules.
Multiple users are supported only with AEAD and `2022-blake3-aes-*` family methods:

* `2022-blake3-aes-*`: the `password` above holds the server PSK, and each entry here holds the corresponding user's PSK; clients write the password as `server-PSK:user-PSK`.
* AEAD methods: leave the `password` above empty, and the client directly uses the corresponding password here.
  AEAD packets themselves carry no user identifier, so the server must try each user's password one by one.

### simple-obfs

Enables simple-obfs obfuscation for TCP connections: effective with `enable: true`; `mode` can be `http` or `tls`.
