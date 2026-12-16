# Redirect

Redirect 透明代理入站，仅代理 TCP 流量。
适用于 Linux、Android 和 macOS。需要配合系统防火墙将流量重定向到该端口，原始目标地址由系统查询得到。

```{.yaml linenums="1"}
listeners:
  - name: redir-in
    type: redir
    port: 7893
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
```

## [通用字段](./index.md)
