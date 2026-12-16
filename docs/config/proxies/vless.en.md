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

(`1rtt` uses only the 1-RTT full handshake; `0rtt` reuses the ticket for 0-RTT when the number of seconds in the ticket issued by the server is non-zero and it has not expired, and otherwise still performs the 1-RTT full handshake.)


Padding is optional and applies only to the 1-RTT full handshake; it is not sent on 0-RTT reuse, and serves to eliminate the length characteristics of the handshake. The default value on both ends is "100-111-1111.75-0-111.50-0-3333":

* After the 1-RTT client/server hello, appends random padding of 111 to 1110 bytes with 100% probability

* Waits a random 0 to 110 milliseconds with 76/100 probability ("probability-from-to")

* Again sends random padding of 0 to 3332 bytes with 51/100 probability (if 0, nothing is sent)

* The server and client can set different padding parameters, chained alternating len and gap; the upper bounds of the len segments sum to at most 65553, and the first segment must have 100% probability with both ends at least 35 bytes

## network

The transport layer. Default: `tcp`. Possible values: `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`; see [Transport Layer Configuration](./transport.md).
