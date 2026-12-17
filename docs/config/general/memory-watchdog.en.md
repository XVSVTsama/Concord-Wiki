# Memory Watchdog

## <span class="concord-new-field">memory-watchdog</span> <span class="concord-new-badge">✦ New in Concord</span> {#_10}

Process-level memory watchdog. Disabled by default.

It is enabled when any of the following holds: `memory-watchdog: true`, `memory-report-only: true`, `memory-limit > 0`, or `memory-safety-margin > 0`.

```{.yaml linenums="1"}
memory-watchdog: false
# Whether to enable the watchdog. Default false
memory-limit: 0
# Fixed memory limit in bytes. Default 0 (no fixed limit)
memory-safety-margin: 0
# Safety margin in bytes. Default 0
memory-report-only: false
# Report-only mode. Default false
```


### memory-limit

When `memory-limit` is positive, it runs in fixed-limit mode. Otherwise it runs in system-available-memory mode, such as cgroup or `/proc/meminfo` on Linux/Android, or `GlobalMemoryStatusEx` on Windows.

If the available-memory value cannot be read, the watchdog stays off. For example, macOS desktops with no limit set.

### memory-report-only

With `memory-report-only: true`, memory pressure is still published and lossless pool/allocator release still happens. Only closing connections and resetting sessions/DNS are skipped.

### Priority

Priority: valid values explicitly set by the host through the `options` of RPC `config.apply`/`config.patch` > startup arguments > the configuration file.

Only positive memory values override lower layers; only `true` boolean values override them. `0` and `false` do not override lower-layer settings.

When the configuration file is reloaded via SIGHUP or the control API's `PUT /configs`, host overrides remain unchanged.
