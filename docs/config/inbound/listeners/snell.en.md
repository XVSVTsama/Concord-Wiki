# Snell

```{.yaml linenums="1"}
listeners:
  - name: snell-in-1
    type: snell
    port: 10815
    listen: 0.0.0.0
    # routing-mark: 0 # set routing-mark on the listening socket (Linux / Android only)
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

See [Common Fields](./index.md#security) for the full `shadow-tls` and `jls-config` fields; the two are mutually exclusive.

## Protocol Settings

### psk

Pre-shared key, required. In v6, `psk` must be 12 to 255 bytes long.

### version

Protocol version; one of `1`–`6`, default `4`.

### mode

v6 only; one of `default`/`unshaped`/`unsafe-raw`, must match the client.

### udp

Whether UDP is supported; default `true`.

### obfs-opts

v1–v5 obfuscation options; `mode` is one of `http`/`tls`.
