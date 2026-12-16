# TProxy

TProxy 透明代理入站，可代理 TCP 与 UDP 流量。
适用于 Linux 和 Android。需要配合系统防火墙和策略路由将流量导入该端口。

```{.yaml linenums="1"}
listeners:
  - name: tproxy-in
    type: tproxy
    port: 7894
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    udp: true
```

## [通用字段](./index.md)

## 协议配置

### udp

是否监听 UDP，默认 `true`。
