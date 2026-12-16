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
    `xtls-rprx-vision` 流控与 Xray-core 的 `xtls-*-udp443` 等效，如需拦截 443 端口的 UDP 流量，请使用逻辑规则：`AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`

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

使用 XUDP 编码，默认关闭。

## encryption

vless encryption 客户端配置：

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

（native/xorpub 的 XTLS Vision 可以 Splice。`1rtt` 只使用 1-RTT 完整握手；`0rtt` 在服务端发的 ticket 秒数不为零且未过期时复用 ticket 做 0-RTT，否则仍走 1-RTT 完整握手）

`/` 表示只能选一个，其后 base64 至少一个、无限串联，由服务端生成，替换时需去掉括号。

Padding 可选，仅作用于 1-RTT 完整握手，0-RTT 复用时不发送，用于消除握手的长度特征。双端默认值均为 "100-111-1111.75-0-111.50-0-3333"：

* 在 1-RTT client/server hello 后以 100% 的概率粘上随机 111 到 1111 字节的 padding

* 以 75% 的概率等待随机 0 到 111 毫秒（"probability-from-to"）

* 再次以 50% 的概率发送随机 0 到 3333 字节的 padding（若为 0 则不 Write()）

* 服务端与客户端可设置不同的 padding 参数，按 len、gap 的顺序无限串联，第一个 padding 需概率 100%、至少 35 字节

## network

传输层，默认 `tcp`。可选值 `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`，见[传输层配置](./transport.md)。
