# 内存看门狗

## <span class="concord-new-field">memory-watchdog</span> <span class="concord-new-badge">✦ Concord 新增</span> {#_10}

进程级内存看门狗，默认关闭。

以下任一条件成立时启用：`memory-watchdog: true`、`memory-report-only: true`、`memory-limit > 0`、`memory-safety-margin > 0`。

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

`memory-limit` 为正数时，按固定上限模式运行。否则按系统可用内存模式运行，如 Linux/Android 的 cgroup 或 `/proc/meminfo`、Windows 的 `GlobalMemoryStatusEx`。

读不到可用内存数值时，看门狗保持关闭。如未设上限的 macOS 桌面。

### memory-report-only

`memory-report-only: true` 时，仍发布内存压力，并做无损的池/分配器释放。仅跳过关闭连接与重置会话/DNS。

### 优先级

优先级：宿主通过 RPC `config.apply`/`config.patch` 的 `options` 显式设置 > `concord run` 命令行参数 > 配置文件。

命令行参数为 `--memory-watchdog`、`--memory-limit`、`--memory-safety-margin`、`--memory-report-only`。SIGHUP 与控制 API 的 `PUT /configs` 重载配置文件时，宿主与命令行覆盖保持不变。
