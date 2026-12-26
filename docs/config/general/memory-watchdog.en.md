# Memory Watchdog

## memory-watchdog {#_10}

Process-wide memory watchdog; disabled by default.

The watchdog is enabled when any of the following holds: `memory-watchdog: true`, `memory-report-only: true`, `memory-limit > 0`, or `memory-safety-margin > 0`.

```{.yaml linenums="1"}
memory-watchdog: false
# Whether to enable the watchdog; default false
memory-limit: 0
# Fixed memory limit, in bytes; default 0 (no fixed limit)
memory-safety-margin: 0
# Safety margin, in bytes; default 0
memory-report-only: false
# Report-only mode; default false
```


### memory-limit

When `memory-limit` is positive, it runs in fixed-limit mode; otherwise it runs in system-available-memory mode, reading available memory from sources such as cgroup or `/proc/meminfo` on Linux/Android, `GlobalMemoryStatusEx` on Windows and `os_proc_available_memory` on iOS.

If the available-memory value cannot be read (for example, on macOS desktop without a limit set, or when reading fails), the watchdog stays off and logs a warning when the configuration is applied.

In an iOS Packet Tunnel extension the system kills the extension at 50 MiB, and the host works to a 44 MiB memory limit by default; the `memory-limit` and `memory-safety-margin` the iOS library starts with can replace those defaults.

### memory-report-only

When set to `true`, it still publishes memory pressure and performs lossless buffer-pool and allocator release; only the steps of closing connections and resetting sessions and DNS are skipped.

### Priority

The precedence of effective values is: explicit values supplied by the host in the `options` of RPC `config.apply`/`config.patch` > `concord run` startup arguments (for the iOS library, the memory limit and safety margin it starts with) > configuration file.

For numeric fields, only values greater than 0 override lower layers, and for boolean fields only `true` counts as enabled; `0` and `false` do not override lower-layer values. Fields omitted in RPC `options` keep the current host override, while passing `0` or `false` clears the corresponding host override and falls back to startup arguments or the configuration file.

When the configuration file is reloaded via SIGHUP or the control API's `PUT /configs`, both host overrides and startup-argument overrides are preserved.
