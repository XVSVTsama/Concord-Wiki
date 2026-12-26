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

Required; encryption algorithm. Only stream ciphers can be selected: `none`, `dummy`, `rc4-md5`, `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20`, `chacha20-ietf`, `xchacha20`.

## password

Required; the SSR connection password.

## obfs

Required; specifies the obfuscation method. Can be `plain`, `http_simple`, `http_post`, `random_head`, `tls1.2_ticket_auth`, or `tls1.2_ticket_fastauth`.

## obfs-param

Additional parameters for the obfuscation method, e.g. the camouflage domain used by `tls1.2_ticket_auth`.

## protocol

Required; specifies the protocol plugin. Can be `origin`, `auth_sha1_v4`, `auth_aes128_md5`, `auth_aes128_sha1`, `auth_chain_a`, or `auth_chain_b`.

## protocol-param

Additional parameters for the protocol plugin.
