# <span class="concord-new-title">[Script]</span> 新式行 <span class="concord-new-badge">✦ Concord 新增</span> {#script-new}

新式脚本行的顺序为触发、`script(…)`、`with` 选项：

```text
request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
response if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
cron "<表达式>" then script("<路径>"[, <参数>]) [with <选项…>]
generic then script("<路径>"[, <参数>]) [with <选项…>]
network-changed then script("<路径>"[, <参数>]) [with <选项…>]
```

| 触发 | 说明 |
|---|---|
| `request if <条件>` | 请求命中条件时运行 |
| `response if <条件>` | 响应命中条件时运行 |
| `cron "<表达式>"` | 按 cron 表达式定时运行 |
| `generic` | 通用脚本，由界面手动运行 |
| `network-changed` | 网络变化时运行 |

条件写法同[新式重写行](rewrite-new.md#condition)。

- 路径是固定字符串，双引号串或反引号串，内容按字面值使用。
- 参数写字符串，或 `{${名}, ${名}}`，已声明参数按名对应、类型保留；
  无值的参数为 `null`。

`with` 之后是逗号分隔的选项：

| 选项 | 取值 | 缺省 |
|---|---|---|
| `enable` | `true`/`false` 或开关参数 `${名}` | `true` |
| `debug` | `true`/`false` 或开关参数 | `false` |
| `tag` | 固定字符串 | 脚本文件名 |
| `img_url` | 固定字符串 | 无 |
| `timeout` | 正数秒，或数字/数字字符串参数 | HTTP 脚本 20，任务脚本 300 |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

- `enable` 为假时，该行不启用；开关参数无值时按 `true`。
- `tag` 是脚本名称。
- `timeout` 是超时秒数；参数无值时保留缺省。
- `requires_body` 用于 HTTP 脚本，表示脚本需要正文；
  `binary_body_mode` 用于 HTTP 脚本，表示正文按二进制传递。

旧式脚本行同[脚本](../../script.md)的 Loon 旧式行；
其 `argument=[{名},{名}]` 或 `argument={名,名}` 中参数按名对应、
类型保留，无值的参数为 `null`。
