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
    #   host: bing.com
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

`shadow-tls`、`jls-config` 的完整字段见[通用字段](./index.md#security)；两者互斥。

## 协议配置

### psk

预共享密钥，必填。v6 的 `psk` 长度须为 12 到 255 字节。

### version

协议版本，可选 `1` 到 `6`，默认 `4`。支持 TCP 连接复用。

### mode

仅 v6 可用，可选 `default`、`unshaped`、`unsafe-raw`，需与客户端一致。

### udp

是否支持 UDP，默认 `true`。

### obfs-opts

v1–v5 的混淆选项，`mode` 可选 `http`、`tls`，`host` 为混淆使用的主机名。
