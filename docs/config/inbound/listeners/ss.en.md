# Shadowsocks

```{.yaml linenums="1"}
listeners:
  - name: ss-in
    type: shadowsocks
    port: 10001
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
    cipher: 2022-blake3-aes-256-gcm
    password: "vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg="
    # users: # multiple users; the matched username can be used in IN-USER rules
    #   username1: 6NNH4wlU1Sg+r8uILmCzg9qogjbKGDh/RXT7SYwFx1g=
    #   username2: 9x0ZrXIZTB5+nwF4QzF+Rn4KfJ2kchNm74aOYhZ+8Sg=
    udp: true
    # simple-obfs: # TCP only
    #   enable: false # set to true to enable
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

See [Common Fields](./index.md#security) for the full `shadow-tls` and `jls-config` fields; the two are mutually exclusive.UDP does not go through the ShadowTLS / JLS wrapper.

## Protocol Settings

### cipher

Cipher, required. Available values: 

#### AEAD 2022

`2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305`

#### AEAD

`aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`

#### Stream ciphers

`aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `rc4-md5`, `chacha20-ietf`

#### `none`

### password

Password. For AEAD 2022 ciphers, the password is the base64 encoding of a key of the corresponding length, which can be generated with `openssl rand --base64 <number-of-bytes>`.
`2022-blake3-aes-128-gcm` uses 16 bytes; the other AEAD 2022 ciphers use 32 bytes. Other ciphers take any string.

### udp

Whether to listen for UDP; default `true`.

### users

Multi-user settings in `username: password` format.The matched username can be used in `IN-USER` rules.
Multiple users can be used only with AEAD and `2022-blake3-aes-*` ciphers: 

* `2022-blake3-aes-*`: the `password` above is the server PSK and the entries here are user PSKs; the client password is `server-PSK:user-PSK`.
* AEAD ciphers: leave the `password` above empty; the client password is the password given here.
  AEAD packets carry no user identifier, so the server side must try every user's password in turn. With many users, use `2022-blake3-aes-*`.

### simple-obfs

TCP simple-obfs obfuscation, enabled with `enable: true`; `mode` is one of `http`/`tls`.
