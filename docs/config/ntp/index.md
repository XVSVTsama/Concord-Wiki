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

NTP 服务开关，默认 `false`。

启用后会按周期向 NTP 服务器查询时间，并据此校正内核内部时钟；`server` 为空或 `interval` 为 `0` 时任务不会运行。

## write-to-system

是否将校正结果写入系统时间，默认 `false`。

需要 root 或管理员权限；Android 上会忽略该项并记录警告。

## server

NTP 服务器地址，默认 `time.apple.com`。

## port

NTP 服务器端口，默认 `123`。

## interval

同步间隔，单位分钟，默认 `30`。

## dialer-proxy

指定发送 NTP 查询使用的代理或策略组名称，默认空。

!!! note
    留空时 NTP 会直接连接目标，不经过出站选择和路由规则；填写 `dialer-proxy` 可强制经由指定出站发送查询。
