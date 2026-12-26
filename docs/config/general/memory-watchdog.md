# 内存看门狗

## memory-watchdog {#_10}

面向整个进程的内存看门狗，默认关闭。

以下任意一项成立时看门狗会启用：`memory-watchdog: true`、`memory-report-only: true`、`memory-limit > 0`、`memory-safety-margin > 0`。

```{.yaml linenums="1"}
memory-watchdog: false
# 是否启用看门狗，默认 false
memory-limit: 0
# 固定内存上限，单位为字节，默认 0（不设固定上限）
memory-safety-margin: 0
# 安全余量，单位为字节，默认 0
memory-report-only: false
# 仅报告模式，默认 false
```


### memory-limit

`memory-limit` 为正值时按固定上限模式运行；否则按系统可用内存模式运行，从 Linux/Android 的 cgroup 或 `/proc/meminfo`、Windows 的 `GlobalMemoryStatusEx`、iOS 的 `os_proc_available_memory` 等来源读取可用内存。

如果读不到可用内存数值（例如未设置上限的 macOS 桌面，或读取失败），看门狗保持关闭，并在应用配置时记录警告。

在 iOS Packet Tunnel 扩展中，系统会在 50 MiB 处终止扩展，宿主默认以 44 MiB 作为内存上限；iOS 库启动时传入的 `memory-limit` 与 `memory-safety-margin` 可以替换这一默认值。

### memory-report-only

设为 `true` 时仍会发布内存压力，并执行无损的缓冲池与分配器释放；只跳过关闭连接以及重置会话和 DNS 的步骤。

### 优先级

有效值的优先级为：宿主通过 RPC `config.apply`/`config.patch` 的 `options` 给出的显式值 > `concord run` 启动参数（iOS 库为启动时传入的内存上限与安全余量） > 配置文件。

数值项只有大于 0 的值才会覆盖下层设置，布尔项只有 `true` 才会视为开启；`0` 和 `false` 不会覆盖下层值。RPC `options` 中省略的字段保留当前宿主覆盖，传入 `0` 或 `false` 会清除对应的宿主覆盖，回落到启动参数或配置文件。

通过 SIGHUP 或控制 API 的 `PUT /configs` 重载配置文件时，宿主覆盖和启动参数覆盖都会保留。
