# <span class="concord-new-title">脚本</span> {#script}

`[Script]` 中每行声明一个 JavaScript 脚本。脚本可以由 HTTP 请求/响应、规则、DNS、系统事件、定时器或手动调用触发。

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
pick = type=rule,script-path=pick.js
resolve = type=dns,script-path=resolve.js
```

声明格式为 `名称 = 逗号分隔的 key=value`；`script-path` 必填，可以是配置目录下的相对路径、绝对路径或 HTTP(S) URL。远程脚本会下载并缓存。

## 脚本类型
#types

| `type` | 触发方式 | 必要参数 |
| --- | --- | --- |
| `http-request` | 请求转发前 | `pattern` |
| `http-response` | 响应返回前 | `pattern` |
| `rule` | 被 `SCRIPT` 规则引用 | 无 |
| `dns` | 被 `[Host]` 的 `script:<name>` 引用 | 无 |
| `event` | 系统事件 | `event-name` |
| `cron` | 定时运行 | `cronexp` |
| `generic` | 手动运行、快捷指令或面板调用 | 无 |

## 常用参数
#parameters

- `pattern`：HTTP 脚本匹配请求 URL 的正则。每个请求最多执行一个匹配的请求脚本和一个响应脚本。
- `requires-body=true`：缓存完整请求或响应正文，允许脚本读取和替换正文。
- `max-size=<字节>`：限制 `requires-body` 的正文大小。
- `script-update-interval=<秒>`：远程脚本的更新间隔，默认 86400 秒。
- `timeout=<秒>`：脚本最长执行时间，默认 5 秒。
- `argument=<文本>`：向脚本提供 `$argument`。
- `engine=auto|jsc|webview`：选择 JavaScript 引擎。
- `debug=true`：每次运行重新加载本地脚本，并将 HTTP 脚本的 `console.log()` 写入请求备注。

HTTP 正文脚本会缓存完整正文，只有确有需要时才启用 `requires-body`。`event` 的 `event-name` 可用 `network-changed`、`notification`、`engine-started` 和 `profile-reloaded`。