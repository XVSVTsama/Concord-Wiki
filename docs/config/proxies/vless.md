# VLESS

```{.yaml linenums="1"}
proxies:
- name: "vless"
  type: vless
  server: server
  port: 443
  udp: true
  uuid: uuid
  flow: xtls-rprx-vision
  # packet-encoding: xudp
  # packet-addr: false
  # xudp: false

  tls: true
  servername: example.com
  alpn:
  - h2
  - http/1.1
  # fingerprint: xxxx
  # client-fingerprint: chrome
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # reality-opts:
  #   public-key: xxxx
  #   short-id: xxxx
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
  # encryption: ""

  network: tcp

  smux:
    enabled: false
```

!!! note
    `xtls-rprx-vision` 的流控效果相当于 Xray-core 中的 `xtls-*-udp443`。

[通用字段](./index.md)

[TLS 字段](./tls.md)

## uuid

必填，VLESS 用户 ID。

## flow

VLESS 的子协议。目前可填 `xtls-rprx-vision`；不填写则不做流控。

## packet-encoding

UDP 包的编码方式，可选 `packetaddr`、`packet`（两者都表示 packet-addr 编码）、`xudp`。如果不设置，VLESS 会使用 XUDP。

## packet-addr

设为 `true` 且未开启 `xudp` 时，UDP 采用 packet-addr 编码，默认关闭。

## xudp

开启 XUDP 编码，默认关闭。未填写 `packet-encoding` 时，VLESS 本来就默认使用 XUDP；一旦把 `packet-encoding` 设为 `packetaddr` 或 `packet`，就改用 packet-addr，而且该显式设置优先于本项。

## encryption

VLESS encryption 的客户端配置：

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

其中 `1rtt` 表示总是执行 1-RTT 的完整握手；`0rtt` 则会在服务端下发的 ticket 秒数不为零且尚未过期时，用该 ticket 做 0-RTT，否则仍退回 1-RTT 完整握手。


Padding 段可以省略，且只影响 1-RTT 完整握手，0-RTT 复用不会携带，目的是掩盖握手报文的长度特征。服务端与客户端的默认值都是 `"100-111-1111.75-0-111.50-0-3333"`：

* 在 1-RTT 的 client/server hello 之后，以 100% 的概率追加随机 111 到 1110 字节的填充；

* 以 76/100 的概率随机等待 0 到 110 毫秒（写法为 `probability-from-to`）；

* 随后以 51/100 的概率再发送 0 到 3332 字节的随机填充，若结果为 0 则不发；

* 服务端和客户端可以配置不同的填充参数，各段按 len、gap 交替串联；所有 len 段的上限相加不得超过 65553，首段概率必须达到 100%，并且该段随机长度的上下限都不得小于 35 字节。

## network

选择传输层，默认 `tcp`，可选 `tcp`、`ws`、`httpupgrade`、`http`、`h2`、`grpc`、`xhttp`，详见[传输层配置](./transport.md)。
