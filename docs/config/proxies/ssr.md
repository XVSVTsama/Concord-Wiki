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

必填，加密算法；只能选择流密码：`none`、`dummy`、`rc4-md5`、`aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`chacha20`、`chacha20-ietf`、`xchacha20`。

## password

必填，SSR 连接密码。

## obfs

必填，指定混淆方式，可取 `plain`、`http_simple`、`http_post`、`random_head`、`tls1.2_ticket_auth`、`tls1.2_ticket_fastauth`。

## obfs-param

附加给混淆方式的参数，例如 `tls1.2_ticket_auth` 使用的伪装域名。

## protocol

必填，指定协议插件，可取 `origin`、`auth_sha1_v4`、`auth_aes128_md5`、`auth_aes128_sha1`、`auth_chain_a`、`auth_chain_b`。

## protocol-param

附加给协议插件的参数。
