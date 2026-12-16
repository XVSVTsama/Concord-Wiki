# Tunnel

端口转发入站：将监听端口收到的流量转发到固定目标，转发连接按 `rules`（或通用字段 `rule` / `proxy`）出站。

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

监听的网络类型，必填，取值为 `tcp`、`udp` 的列表。

### target

转发目标地址，必填，格式为 `主机:端口`。

顶层 `tunnels` 是另一种端口转发写法，参阅 [Tunnel](../../tunnels.md)。
