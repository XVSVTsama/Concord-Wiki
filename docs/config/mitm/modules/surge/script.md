# 脚本 {#script}

`[Script]` 的每一行对应一个 JavaScript 脚本定义，触发来源可以是 HTTP 请求或响应、规则匹配、DNS 查询、系统事件、定时任务，也可以是手动执行。

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
pick = type=rule,script-path=pick.js
resolve = type=dns,script-path=resolve.js
```

声明采用 `名称 = key=value,...` 的形式，多个参数以逗号分隔。`script-path` 不能省略：值若是 HTTP(S) URL，会作为远程脚本下载并缓存；否则要对应本模块 `attachments` 中的附件键，附件缺失时整条脚本行会被丢弃。

## 脚本类型 {#types}

| `type` | 触发方式 | 必要参数 |
| --- | --- | --- |
| `http-request` | 请求转发给上游之前 | `pattern` |
| `http-response` | 响应返回给客户端之前 | `pattern` |
| `rule` | 由 `SCRIPT` 规则引用调用 | 无 |
| `dns` | 由 `[Host]` 中的 `script:<name>` 调用 | 无 |
| `event` | 特定系统事件发生时 | `event-name` |
| `cron` | 按时间表达式定时运行 | `cronexp` |
| `generic` | 手动触发、快捷指令或面板调用 | 无 |

## 常用参数 {#parameters}

- `pattern`：HTTP 脚本用来匹配请求 URL 的正则表达式。一次请求最多只会执行一个命中的请求脚本和一个命中的响应脚本。
- `requires-body=true`：先把完整的请求或响应正文缓存下来，脚本才能读取并改写它。
- `max-size=<字节>`：为启用 `requires-body` 的正文设置大小上限。
- `timeout=<秒>`：脚本运行的最长时限，缺省为 5 秒。
- `argument=<文本>` / `argument-json=<JSON>`：把内容作为 `$argument` 传给脚本。
- `binary-body-mode=true`：把 `body` 以二进制形式交给脚本；`full-header-mode=true`：把 `headers` 以条目数组的形式交给脚本。
- `enable=false` / `enabled=false`：禁用该行，不执行对应脚本。

HTTP 脚本开启 `requires-body` 时会缓存整个正文。`event` 脚本的 `event-name` 仅支持 `network-changed`、`engine-started`、`profile-reloaded` 三个值，`notification` 等名称会被拒绝。另外，`script-update-interval`、`engine`、`debug` 并不被解析，写了也不会产生作用。
