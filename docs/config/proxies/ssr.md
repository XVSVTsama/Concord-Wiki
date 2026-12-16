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

[通用字段](./index.md)

## cipher

必须，字符串。加密方法，支持流密码：`none`、`dummy`、`rc4-md5`、`aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`chacha20`、`chacha20-ietf`、`xchacha20`。

## password

必须，字符串。密码。

## obfs

必须，字符串。混淆方式，可选 `plain`、`http_simple`、`http_post`、`random_head`、`tls1.2_ticket_auth`、`tls1.2_ticket_fastauth`。

## obfs-param

字符串。混淆参数，如 `tls1.2_ticket_auth` 的伪装域名。

## protocol

必须，字符串。协议，可选 `origin`、`auth_sha1_v4`、`auth_aes128_md5`、`auth_aes128_sha1`、`auth_chain_a`、`auth_chain_b`。

## protocol-param

字符串。协议参数。
