# Snell

```{.yaml linenums="1"}
listeners:
  - name: snell-in-1
    type: snell
    port: 10815
    listen: 0.0.0.0
    # routing-mark: 0 # sets routing-mark on the listening socket (Linux / Android only)
    psk: your-password
    version: 4 # 1 / 2 / 3 / 4 / 5 / 6, default 4
    udp: true # whether UDP is supported, default true
    # mode: default # v6 only: default / unshaped / unsafe-raw, must match the client
    # obfs-opts: # v1-v5
    #   mode: http # http / tls
    # shadow-tls: # see "Security Wrappers" under Common Fields
    #   enable: true
    #   version: 3
    #   users:
    #     - name: 1
    #       password: password
    #   handshake:
    #     dest: test.com:443
    # jls-config: # see "Security Wrappers" under Common Fields
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: test.com:443
    # rule: sub-rule-name1
    # proxy: proxy
```

## [Common Fields](./index.md)

Complete `shadow-tls` and `jls-config` fields are in [Common Fields](./index.md#security); the two cannot be used at the same time.

## Protocol Settings

### psk

Pre-shared key, required. With v6, the length of `psk` must be between 12 and 255 bytes.

### version

Snell protocol version; values `1` to `6`, default `4`.

### mode

Effective only on v6; can be `default`, `unshaped` or `unsafe-raw`, and must match the client.

### udp

Whether to enable UDP; default `true`.

### obfs-opts

Obfuscation settings for v1 to v5; `mode` can be `http` or `tls`. v6 does not support this item.
