# ShadowsocksR

```{.yaml linenums="1"}
proxies:
  - name: "ssr"
    type: ssr
    server: server
    port: 443
    cipher: chacha20-ietf
    password: "password"
    obfs: tls1.2_ticket_auth
    protocol: auth_sha1_v4
    # obfs-param: domain.tld
    # protocol-param: "#"
    # udp: true
```

[Common Fields](./index.md)

## cipher

Required. The encryption method; supported stream ciphers: `none`, `dummy`, `rc4-md5`, `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20`, `chacha20-ietf`, `xchacha20`.

## password

Required. The password.

## obfs

Required. The obfuscation method. Possible values: `plain`/`http_simple`/`http_post`/`random_head`/`tls1.2_ticket_auth`/`tls1.2_ticket_fastauth`.

## obfs-param

The obfuscation parameter, such as the masquerade domain name for `tls1.2_ticket_auth`.

## protocol

Required. The protocol. Possible values: `origin`/`auth_sha1_v4`/`auth_aes128_md5`/`auth_aes128_sha1`/`auth_chain_a`/`auth_chain_b`.

## protocol-param

The protocol parameter.
