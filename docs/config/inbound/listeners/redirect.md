# Redirect

`redir` 是只处理 TCP 的透明代理入站，不代理 UDP。
它可在 Linux、Android 和 macOS 上使用（Windows 没有 `redir`）；连接原本要去的目标地址由系统查询得到，macOS 上 IPv6 连接也能读取原目标地址。

```{.yaml linenums="1"}
listeners:
  - name: redir-in
    type: redir
    port: 7893
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
```

## [通用字段](./index.md)
