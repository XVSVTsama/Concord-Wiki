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

必填，指定 OpenVPN 服务端的地址。

## port

必填，OpenVPN 服务端监听的端口。

## proto

所用的传输协议，可选 `udp`、`udp4`、`tcp`、`tcp-client`、`tcp4`、`tcp4-client`，默认 `udp`。

## username

采用 `auth-user-pass` 认证方式时提供的用户名。

## password

采用 `auth-user-pass` 认证方式时提供的密码。

!!! note
    `cert` 和 `key` 必须成对出现：要么都填写，要么都不填；省略两者时 `username` 必填。`username`/`password` 与客户端证书并不互斥，可以同时配置。

## ca

必填，内联在配置中的 CA 证书 PEM。

服务端证书只用 `ca` 来验证，既不检查主机名，也不会发送 SNI。

## cert

内联的客户端证书 PEM。

## key

内联的客户端私钥 PEM。

## tls-auth

此选项与 `tls-crypt`、`tls-crypt-v2` 只能选一个。

## key-direction

配置了 `tls-auth` 时使用，可取值 `"1"` 或 `"0"`；省略或写空字符串表示双向模式（`bidirectional`）。

## tls-crypt

不能与 `tls-auth` 或 `tls-crypt-v2` 同时启用。

## tls-crypt-v2

不能与 `tls-auth` 或 `tls-crypt` 同时启用。

## ping

保活 ping 的发送间隔，单位为秒。填写非零值时使用本项；未填写或为 `0` 时，采用服务端下发的非零值；若两边都没给出，则不启用保活。

## ping-restart

超过多少秒没有收到数据就重新建立连接，单位为秒。本项非零时以此为准；未填写或为 `0` 时，跟随服务端下发的非零值；两者都缺失则关闭该机制。

## peer-info

随握手发送给服务端的一组 peer-info 键值对。`IV_VER` 允许覆盖程序内置值；`IV_PROTO` 和 `IV_CIPHERS` 只使用内置值，因此同名的自定义项会被剔除；开启 `comp-lzo` 时，`IV_LZO` 同样保留内置值。剩下的键会按名称排序后附加，供服务端依据 peer-info 决定是否放行。

## tran-window

rekey 完成后旧 data key 还能保留多少秒，默认 `3600` 秒。

若明确设为 `0`，旧密钥会立即失效。

## handshake-timeout

握手超时时间（秒），默认 `0`；填 `0` 表示不单独限制，等待多久由外层连接的超时决定。

## dev

虚拟网卡的类型，可填 `tun` 或留空，默认 `tun`。

## cipher

数据通道采用的加密算法，默认 `AES-128-GCM`。

可选值为 `AES-128-GCM`、`AES-192-GCM`、`AES-256-GCM`、`AES-128-CBC`、`AES-192-CBC`、`AES-256-CBC`、`CHACHA20-POLY1305`；简写 `AES-CBC` 会被当作 `AES-128-CBC`。

## data-ciphers

数据通道可用 cipher 的协商列表，既可以写字符串数组，也可以写以冒号分隔的字符串。列表经 `IV_CIPHERS` 发给服务端，再与服务端下发的列表取交集，并采用其中的第一个匹配项。

## data-ciphers-fallback

协商没有结果时退而使用的 cipher。

## auth

数据完整性校验算法，可选 `MD5`、`SHA1`、`SHA256`、`SHA384`、`SHA512`，默认 `SHA256`。当数据通道使用 CBC 类 cipher 时，以及 `tls-auth` 计算 HMAC 时，都采用此算法。

## comp-lzo

数据压缩处理方式：`yes` 与 `adaptive` 表示开启，其他任何值（包括 `no`）都表示关闭。开启后只接收 LZO 压缩包，发送端不会压缩数据。

## udp

OpenVPN 节点默认启用 UDP，不必额外填写；实际走 UDP 还是 TCP 由 `proto` 决定。

## mtu

隧道的 MTU，默认 `1500`，超出 1280–65495 范围的值会被截到边界。

## ip-stack

IP 协议栈相关设置。

### ip-stack.congestion-controller

隧道内 TCP 连接的拥塞控制算法，可选 `cubic`、`reno`、`bbr`，默认 `cubic`；写成 `bbr3` 时按 `cubic` 运行。

## dialer-proxy

让 OpenVPN 连接经由指定的出站代理或策略组发出，填它们的 `name`。

## remote-dns-resolve

设为开启后，目标域名改由隧道内的 `dns` 服务器解析；默认关闭，`dns` 为空时不起作用。

## dns

远程解析所用的 DNS 服务器列表（字符串数组），在 `remote-dns-resolve: true` 时生效。

可接受裸 IP、`IP:端口`，以及带 `udp://` 或 `tcp://` 前缀的地址；无法识别的条目会被跳过并给出警告，若没有任何可用服务器则节点被拒绝。
