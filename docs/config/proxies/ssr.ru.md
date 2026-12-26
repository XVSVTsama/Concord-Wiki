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

[Общие поля](./index.md)

## cipher

Обязательное поле: алгоритм шифрования; доступны только потоковые шифры: `none`, `dummy`, `rc4-md5`, `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20`, `chacha20-ietf`, `xchacha20`.

## password

Обязательное поле: пароль соединения SSR.

## obfs

Обязательное поле: способ обфускации; допустимые значения `plain`, `http_simple`, `http_post`, `random_head`, `tls1.2_ticket_auth`, `tls1.2_ticket_fastauth`.

## obfs-param

Дополнительный параметр обфускации, например домен маскировки для `tls1.2_ticket_auth`.

## protocol

Обязательное поле: протокольный плагин; допустимые значения `origin`, `auth_sha1_v4`, `auth_aes128_md5`, `auth_aes128_sha1`, `auth_chain_a`, `auth_chain_b`.

## protocol-param

Дополнительный параметр протокольного плагина.
