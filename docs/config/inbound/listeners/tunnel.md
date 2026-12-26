# Tunnel

`tunnel` 入站把监听端口收到的流量转发到固定目标。
转发的连接和其他入站一样，交由全局 `rules` 或通用字段 `rule`、`proxy` 选择出站。

```{.yaml linenums="1"}
listeners:
  - name: tunnel-in
    type: tunnel
    port: 10816
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    network: [tcp, udp]
    target: target.com:443
```

## [通用字段](./index.md)

## 协议配置

### network

必填项，说明要监听哪些网络，值为 `tcp`、`udp` 组成的列表。配置加载时就会检查 `network` 与 `target` 是否存在。

### target

必填的转发目标，写作 `主机:端口`；这个格式要到构建入站时才会校验。

顶层 `tunnels` 用来配置同类端口转发，详见 [Tunnel](../../tunnels.md)。
