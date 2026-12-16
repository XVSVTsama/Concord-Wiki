# NTP

```{.yaml linenums="1"}
ntp:
  enable: true
  write-to-system: false
  server: time.apple.com
  port: 123
  interval: 30
  # dialer-proxy: DIRECT
```

## enable

是否启用 NTP 服务，默认 `false`。

可选值 `true/false`

启用后周期性向 NTP 服务器查询时间，校正内核内部时钟。`server` 为空或 `interval` 为 `0` 时不运行。

## write-to-system

是否同步至系统时间，默认 `false`。

可选值 `true/false`

需要 root 或管理员模式运行。Android 上忽略此项。

## server

NTP 服务地址，默认 `time.apple.com`。

## port

NTP 服务端口，默认 `123`。

## interval

同步时间间隔，单位为分钟，默认 `30`。

## dialer-proxy

经哪个代理或策略组发送 NTP 查询，默认空。填写代理或策略组名称。

!!! note
    留空时 NTP 直接对目标发起连接，不经过出站和路由规则。填写 `dialer-proxy` 可强制指定出站。
