---
description: "The concord command line: concord run and concord -t."
---

# Command line

```sh
concord run -c config.yaml
concord -t -c config.yaml
```

## `concord run`

Loads the configuration and opens the listeners declared in it (`mixed-port`, `port`, `socks-port`, `redir-port`, `tproxy-port`, `tun`, `listeners`, `tunnels`, `ss-config`, `vmess-config`).

Logs are written to standard error according to the configuration's `log-level`.

Ctrl-C or SIGTERM stops it.

On macOS and Linux, SIGHUP re-reads the configuration; a configuration that fails validation does not replace the running configuration, and the error is logged.

A configuration declaring protocol server listeners runs as a server with the same command; there is no separate server mode.

| Option | Description |
| --- | --- |
| `-c`, `-f`, `--config <file>` | Configuration to run; default is `config.yaml` in the home directory |
| `-d`, `--directory <directory>` | Home directory; default `~/.config/concord` |
| `--memory-watchdog` | Enable the process memory watchdog |
| `--memory-limit <bytes>` | Enable the watchdog with a process memory limit |
| `--memory-safety-margin <bytes>` | Safety margin for the watchdog |
| `--memory-report-only` | Only record memory pressure, without closing connections |
| `-h`, `--help` | Print help |

The home directory holds the working copy `config.yaml`, provider caches, and Geo data.

The working copy is replaced by the `-c` file on every start and reload.

## `concord -t`

Loads only, without running, and outputs JSON.

`-c`/`--config <file>` is required (`-f` is not accepted).

`--android` validates the way the Android build loads it.

On successful load it prints `{"warnings": [{"level", "code", "path", "message"}]}`, with status code 0.

A `level` of `warning` means a problem that changes behaviour; `info` means the rest.

An entry about a configuration key also carries `key` (a DNS upstream carries its index); an entry about a node or a listener also carries `subject` (`{"kind", "name"}`).

On load failure it prints `{"error": "..."}` and exits with status code 1.

When MITM is enabled, unreadable MITM lines are skipped line by line and reported (`mitm_line`, with the configuration line number).

jq and cron expressions, scripts, and the files they reference are validated when that section is applied.
