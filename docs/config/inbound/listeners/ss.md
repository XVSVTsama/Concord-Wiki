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

`shadow-tls` 和 `jls-config` 的完整字段见[通用字段](./index.md#security)，两者只能选一个。UDP 流量不会被套上 ShadowTLS 或 JLS 封装。

## 协议配置

### cipher

加密方法，必填。可选值如下：

#### AEAD 2022

`2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm`、`2022-blake3-chacha20-poly1305`、`2022-blake3-chacha8-poly1305`

#### AEAD

`aes-128-gcm`、`aes-256-gcm`、`aes-128-ccm`、`aes-256-ccm`、`aes-128-gcm-siv`、`aes-256-gcm-siv`、`chacha20-ietf-poly1305`、`xchacha20-ietf-poly1305`

#### 流加密

`aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`rc4-md5`、`chacha20-ietf`

#### `none`

### password

密码。AEAD 2022 方法的密码必须是对应长度密钥的 base64 编码：`2022-blake3-aes-128-gcm` 需要 16 字节密钥，其他 AEAD 2022 方法需要 32 字节。其余方法可以使用任意字符串。

### udp

是否开启 UDP 监听，缺省为 `true`。

### users

多用户表，条目写作 `用户名: 密码`；认证成功的用户名可用于 `IN-USER` 规则。
多用户只支持 AEAD 及 `2022-blake3-aes-*` 系列方法：

* `2022-blake3-aes-*`：上方 `password` 填服务端 PSK，这里每一项填对应用户的 PSK；客户端把密码写成 `服务端PSK:用户PSK`。
* AEAD 方法：上方 `password` 要留空，客户端直接使用这里对应的密码。
  AEAD 报文本身不携带用户标识，因此服务端必须逐个尝试每个用户的密码。

### simple-obfs

为 TCP 连接启用 simple-obfs 混淆：`enable: true` 时生效，`mode` 可填 `http` 或 `tls`。
