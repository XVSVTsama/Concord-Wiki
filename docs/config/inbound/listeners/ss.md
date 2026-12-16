# Shadowsocks

```{.yaml linenums="1"}
listeners:
  - name: ss-in
    type: shadowsocks
    port: 10001
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    cipher: 2022-blake3-aes-256-gcm
    password: "vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg="
    # users: # 多用户，匹配到的用户名可用于 IN-USER 规则
    #   username1: 6NNH4wlU1Sg+r8uILmCzg9qogjbKGDh/RXT7SYwFx1g=
    #   username2: 9x0ZrXIZTB5+nwF4QzF+Rn4KfJ2kchNm74aOYhZ+8Sg=
    udp: true
    # simple-obfs: # 仅 TCP
    #   enable: false # 设置为 true 时开启
    #   mode: http # 可选值：http、tls
    # shadow-tls: # 见通用字段「安全封装」
    #   enable: true
    #   version: 3
    #   users:
    #     - name: 1
    #       password: password
    #   handshake:
    #     dest: test.com:443
    # jls-config: # 见通用字段「安全封装」
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

`shadow-tls`、`jls-config` 的完整字段见[通用字段](./index.md#security)；两者互斥。UDP 不经过 ShadowTLS / JLS 封装。

## 协议配置

### cipher

加密方法，必填。可用值：

* AEAD 2022：`2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm`、`2022-blake3-chacha20-poly1305`、`2022-blake3-chacha8-poly1305`
* AEAD：`aes-128-gcm`、`aes-256-gcm`、`aes-128-ccm`、`aes-256-ccm`、`aes-128-gcm-siv`、`aes-256-gcm-siv`、`chacha20-ietf-poly1305`、`xchacha20-ietf-poly1305`
* 流加密：`aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`rc4-md5`、`chacha20-ietf`
* `none`

### password

密码。AEAD 2022 方法的密码为对应长度密钥的 base64 编码，可用 `openssl rand --base64 <字节数>` 生成。
`2022-blake3-aes-128-gcm` 为 16 字节，其余 AEAD 2022 方法为 32 字节。其他方法为任意字符串。

### udp

是否监听 UDP，默认 `true`。

### users

多用户配置，格式为 `用户名: 密码`。匹配到的用户名可用于 `IN-USER` 规则。
仅 AEAD 与 `2022-blake3-aes-*` 加密可使用多用户：

* `2022-blake3-aes-*`：上方 `password` 为服务端 PSK，此处为用户 PSK，客户端密码填写 `服务端PSK:用户PSK`。
* AEAD 加密：上方 `password` 需留空，客户端密码直接填写此处的密码。
  AEAD 数据包不含用户标识，服务端需逐个尝试所有用户的密码。用户较多时请使用 `2022-blake3-aes-*`。

### simple-obfs

TCP simple-obfs 混淆，`enable: true` 时开启，`mode` 可选值 `http`/`tls`。
