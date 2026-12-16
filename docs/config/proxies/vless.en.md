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
    The `xtls-rprx-vision` flow control is equivalent to Xray-core's `xtls-*-udp443`. To block UDP traffic on port 443, use a logical rule: `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## uuid

Required. The VLESS user ID.

## flow

The VLESS sub-protocol; the available value is `xtls-rprx-vision`. If not set, no flow control is used.

## packet-encoding

UDP packet encoding. Possible values: `packetaddr`/`packet` (packet-addr encoding)/`xudp`. If not set, XUDP is used by default.

## packet-addr

When `true` and `xudp` is not enabled, packet-addr UDP encoding is used. Disabled by default.

## xudp

Uses XUDP encoding. Disabled by default.

## encryption

The vless encryption client configuration:

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

(The XTLS Vision of native/xorpub can Splice. `1rtt` uses only the 1-RTT full handshake; `0rtt` reuses the ticket for 0-RTT when the number of seconds in the ticket issued by the server is non-zero and it has not expired, and otherwise still performs the 1-RTT full handshake.)


Padding is optional and applies only to the 1-RTT full handshake; it is not sent on 0-RTT reuse, and serves to eliminate the length characteristics of the handshake. The default value on both ends is "100-111-1111.75-0-111.50-0-3333":

* After the 1-RTT client/server hello, appends random padding of 111 to 1111 bytes with 100% probability

* Waits a random 0 to 111 milliseconds with 75% probability ("probability-from-to")

* Again sends random padding of 0 to 3333 bytes with 50% probability (if 0, no Write() is performed)

* The server and client can set different padding parameters, chained without limit in len, gap order; the first padding must have 100% probability and at least 35 bytes

## network

The transport layer. Default: `tcp`. Possible values: `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`; see [Transport Layer Configuration](./transport.md).
