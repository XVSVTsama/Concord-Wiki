# Tunnel

端口转发入站，监听端口收到的流量转发到固定目标。
转发连接按 `rules`（或通用字段 `rule` / `proxy`）出站。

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

监听的网络类型，必填，`tcp`、`udp` 的列表。`network`、`target` 缺键在配置加载时校验。

### target

转发目标地址，必填，格式为 `主机:端口`；该格式在入站构建时校验。

顶层 `tunnels` 是端口转发，参阅 [Tunnel](../../tunnels.md)。
