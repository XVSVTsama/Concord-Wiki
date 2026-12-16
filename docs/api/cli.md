---
description: "concord 命令行：concord run 与 concord -t。"
---

# 命令行

```sh
concord run -c config.yaml
concord -t -c config.yaml
```

## `concord run`

加载配置，打开配置声明的监听（`mixed-port`、`port`、`socks-port`、`redir-port`、`tproxy-port`、`tun`、`listeners`、`tunnels`、`ss-config`、`vmess-config`）。

按配置的 `log-level` 向标准错误输出日志。

Ctrl-C 或 SIGTERM 停止。

macOS 与 Linux 上 SIGHUP 重新读取配置；校验失败的配置不替换正在运行的配置，错误记入日志。

声明协议服务监听的配置以同一命令作为服务器运行，没有单独的服务器模式。

| 选项 | 说明 |
| --- | --- |
| `-c`、`-f`、`--config <文件>` | 要运行的配置；缺省为主目录下的 `config.yaml` |
| `-d`、`--directory <目录>` | 主目录；缺省 `~/.config/concord` |
| `--memory-watchdog` | 开启进程内存看门狗 |
| `--memory-limit <字节>` | 以进程内存上限开启看门狗 |
| `--memory-safety-margin <字节>` | 看门狗的安全余量 |
| `--memory-report-only` | 只记录内存压力，不关闭连接 |
| `-h`、`--help` | 打印帮助 |

主目录存放工作副本 `config.yaml`、提供者缓存与 Geo 数据。

工作副本每次启动与重载时以 `-c` 文件替换。

## `concord -t`

只加载不运行，输出 JSON。

`-c`/`--config <文件>` 必填（不接受 `-f`）。

`--android` 按 Android 构建的加载方式校验。

加载成功打印 `{"warnings": [{"level", "code", "path", "message"}]}`，状态码 0。

`level` 为 `warning` 表示改变行为的问题，`info` 为其余。

关于某个配置键的条目另带 `key`（DNS 上游带其序号）；关于某个节点或监听的条目另带 `subject`（`{"kind", "name"}`）。

加载失败打印 `{"error": "..."}`，并以状态码 1 退出。

MITM 开启时，读不懂的 MITM 行逐行跳过并报告（`mitm_line`，带配置行号）。

jq 与 cron 表达式、脚本及其引用的文件在该段应用时校验。
