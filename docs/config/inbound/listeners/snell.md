# Snell

```{.yaml linenums="1"}
listeners:
  - name: snell-in-1
    type: snell
    port: 10815
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    psk: your-password
    version: 4 # 1 / 2 / 3 / 4 / 5 / 6，默认 4
    udp: true # 是否支持 UDP，默认 true
    # mode: default # 仅 v6：default / unshaped / unsafe-raw，需与客户端一致
    # obfs-opts: # v1-v5
    #   mode: http # http / tls
    # shadow-tls: # 见通用字段「安全封装」
    #   enable: true
    #   version: 3
    #   users:
    #     - name: 1
    #       password: password
    #   handshake:
    #     dest: test.com:443
    # jls-config: # 见通用字段「安全封装」
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: test.com:443
    # rule: sub-rule-name1
    # proxy: proxy
```

## [通用字段](./index.md)

`shadow-tls` 与 `jls-config` 的完整字段在[通用字段](./index.md#security)，两者不能同时使用。

## 协议配置

### psk

必填的预共享密钥。使用 v6 时，`psk` 的长度必须在 12 到 255 字节之间。

### version

Snell 协议版本，取值 `1` 到 `6`，缺省为 `4`。

### mode

只在 v6 上有效，可填 `default`、`unshaped`、`unsafe-raw`，并且要与客户端保持一致。

### udp

是否启用 UDP，缺省为 `true`。

### obfs-opts

v1 到 v5 的混淆设置；`mode` 可选 `http` 或 `tls`。v6 不支持这一项。
