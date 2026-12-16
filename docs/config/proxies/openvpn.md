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

[通用字段](./index.md)

## server

必须，OpenVPN 服务器地址。

## port

必须，OpenVPN 服务器端口。

## proto

传输协议，可选值 `udp`/`udp4`/`tcp`/`tcp-client`/`tcp4`/`tcp4-client`，默认 `udp`。

## username / password

`auth-user-pass` 认证模式所需的用户名与密码。

!!! note
    `cert` 与 `key` 必须同时填写或同时省略，省略时必须填写 `username`。`username`/`password` 也可与证书同时填写。

## ca

必须，内联 CA 证书 PEM 内容，可从 `.ovpn` 文件的 `<ca>` 标签中复制。

服务端证书仅以 `ca` 校验，不校验主机名，不发送 SNI。

## cert

内联客户端证书 PEM 内容，可从 `.ovpn` 文件的 `<cert>` 标签中复制。

## key

内联客户端私钥 PEM 内容，可从 `.ovpn` 文件的 `<key>` 标签中复制。

## tls-auth

从 `.ovpn` 文件的 `<tls-auth>` 标签中复制。与 `tls-crypt`、`tls-crypt-v2` 互斥。

## key-direction

使用 `tls-auth` 时填写，可选值 `"1"`/`"0"`。不填或为空字符串时为双向模式（`bidirectional`）。

## tls-crypt

TLS 加密密钥。从 `.ovpn` 文件的 `<tls-crypt>` 标签中复制，不需要保留标签。与 `tls-auth`、`tls-crypt-v2` 互斥。

## tls-crypt-v2

从 `.ovpn` 文件的 `<tls-crypt-v2>` 标签中复制客户端密钥，不需要保留标签。与 `tls-auth`、`tls-crypt` 互斥。

## ping

保活 ping 间隔，单位为秒。填写非零值时以此为准，未填写或为 `0` 时采用服务端推送的非零值。两者皆无则不启用。

## ping-restart

多久未收到数据后重启连接，单位为秒。填写非零值时以此为准，未填写或为 `0` 时采用服务端推送的非零值。两者皆无则不启用。

## peer-info

透传给服务端的 peer-info 键值对，追加在内置 `IV_VER`/`IV_PROTO`/`IV_CIPHERS` 之后。供服务端按 peer-info 做准入判断。

## tran-window

旧 data key 在 rekey 后保留的秒数，默认 `3600` 秒。

显式设为 `0` 表示立即过期，应与服务端 `--tran-window` 对齐。

## handshake-timeout

握手超时时间，默认 `0` 秒。`0` 表示仅使用外层连接超时。

## dev

虚拟网卡类型，默认 `tun`（仅此取值）。

## cipher

数据通道加密方式，默认 `AES-128-GCM`。

可选值 `AES-128-GCM`/`AES-192-GCM`/`AES-256-GCM`/`AES-128-CBC`/`AES-192-CBC`/`AES-256-CBC`/`CHACHA20-POLY1305`。`AES-CBC` 按 `AES-128-CBC` 处理。

## data-ciphers

数据通道 cipher 协商列表，字符串数组，或冒号分隔的字符串。经 IV_CIPHERS 发送给服务端，与服务端推送的列表取交集中的第一个匹配项。

## data-ciphers-fallback

协商失败时的回退 cipher（对应 `--data-ciphers-fallback`）。

## auth

数据验证算法，可选值 `MD5`/`SHA1`/`SHA256`/`SHA384`/`SHA512`，默认 `SHA256`。CBC cipher 时生效。

## comp-lzo

数据压缩方式，可选值 `yes`/`no`/`adaptive`。启用后接收 LZO 压缩的数据包，发送时不压缩。

## udp

UDP 默认开启，无需填写，传输协议由 `proto` 决定。

## mtu

隧道 MTU，默认 `1500`，取值范围 1280–65495。

## ip-stack

IP 协议栈配置。

### ip-stack.congestion-controller

隧道内 TCP 拥塞控制算法，可选值 `cubic`/`reno`/`bbr`，默认 `cubic`。填 `bbr3` 时按 `cubic` 运行。

## dialer-proxy

指定出站代理或策略组的 `name`；设置后 OpenVPN 连接通过该出站发出。

## remote-dns-resolve

启用后目标域名经隧道内的 `dns` 服务器解析，默认关闭。

## dns

远程解析使用的 DNS 服务器（字符串数组），`remote-dns-resolve: true` 时生效。

仅接受普通 UDP/TCP 服务器：裸 IP、IP:端口或 `udp://`/`tcp://` 地址。
