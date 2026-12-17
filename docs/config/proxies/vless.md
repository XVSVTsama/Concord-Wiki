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
    `xtls-rprx-vision` 流控与 Xray-core 的 `xtls-*-udp443` 等效

[通用字段](./index.md)

[TLS 字段](./tls.md)

## uuid

必须，VLESS 用户 ID。

## flow

VLESS 子协议，可用值为 `xtls-rprx-vision`，不填则无流控。

## packet-encoding

UDP 包编码，可选值 `packetaddr`/`packet`（packet-addr 编码）/`xudp`。不填时默认使用 XUDP。

## packet-addr

为 `true` 且未启用 `xudp` 时使用 packet-addr UDP 编码，默认关闭。

## xudp

启用 XUDP 编码，默认关闭。未设置 `packet-encoding` 时，VLESS 默认使用 XUDP；设置 `packet-encoding: packetaddr` 或 `packet` 时改用 packet-addr，且优先于此字段。

## encryption

vless encryption 客户端配置：

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

（`1rtt` 只使用 1-RTT 完整握手；`0rtt` 在服务端发的 ticket 秒数不为零且未过期时复用 ticket 做 0-RTT，否则仍走 1-RTT 完整握手）


Padding 可选，仅作用于 1-RTT 完整握手，0-RTT 复用时不发送，用于消除握手的长度特征。双端默认值均为 "100-111-1111.75-0-111.50-0-3333"：

* 在 1-RTT client/server hello 后以 100% 的概率粘上随机 111 到 1110 字节的 padding

* 以 76/100 的概率等待随机 0 到 110 毫秒（"probability-from-to"）

* 再次以 51/100 的概率发送随机 0 到 3332 字节的 padding（若为 0 则不发送）

* 服务端与客户端可设置不同的 padding 参数，按 len、gap 交替串联；各 len 段的上限之和至多 65553，首段概率须为 100% 且两端均至少 35 字节

## network

传输层，默认 `tcp`。可选值 `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`，见[传输层配置](./transport.md)。
