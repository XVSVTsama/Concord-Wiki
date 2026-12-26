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
    The flow control effect of `xtls-rprx-vision` is equivalent to `xtls-*-udp443` in Xray-core.

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## uuid

Required; the VLESS user ID.

## flow

The VLESS sub-protocol. Currently `xtls-rprx-vision` can be filled in; if left empty, no flow control is applied.

## packet-encoding

Encoding method for UDP packets; can be `packetaddr`, `packet` (both indicate packet-addr encoding), or `xudp`. If not set, VLESS uses XUDP.

## packet-addr

When set to `true` and `xudp` is not enabled, UDP uses packet-addr encoding; disabled by default.

## xudp

Enables XUDP encoding; disabled by default. When `packet-encoding` is not filled in, VLESS uses XUDP by default anyway; once `packet-encoding` is set to `packetaddr` or `packet`, packet-addr is used instead, and this explicit setting takes precedence over this option.

## encryption

Client configuration for VLESS encryption:

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

Here `1rtt` means a full 1-RTT handshake is always performed; `0rtt` uses the ticket for 0-RTT when the ticket seconds issued by the server are non-zero and the ticket has not expired, otherwise it still falls back to a full 1-RTT handshake.


The Padding section can be omitted, and it affects only the full 1-RTT handshake; 0-RTT reuse does not carry it. Its purpose is to mask the length characteristics of handshake messages. The default value on both the server and the client is `"100-111-1111.75-0-111.50-0-3333"`:

* After the 1-RTT client/server hello, append random padding of 111 to 1110 bytes with 100% probability;

* With probability 76/100, wait a random 0 to 110 milliseconds (written as `probability-from-to`);

* Then, with probability 51/100, send another 0 to 3332 bytes of random padding; if the result is 0, nothing is sent;

* The server and client can be configured with different padding parameters, with the segments chained alternately by len and gap; the sum of the upper bounds of all len segments must not exceed 65553, the first segment's probability must reach 100%, and both the lower and upper bounds of that segment's random length must not be less than 35 bytes.

## network

Selects the transport layer; default `tcp`. Can be `tcp`, `ws`, `httpupgrade`, `http`, `h2`, `grpc`, or `xhttp`; see [Transport Configuration](./transport.md) for details.
