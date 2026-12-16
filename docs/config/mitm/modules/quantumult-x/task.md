# <span class="concord-new-title">任务</span> <span class="concord-new-badge">✦ Concord 新增</span> {#task}

任务让脚本定时运行，或在网络变化时、手动触发时运行。三种行形：

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

| 行形 | 何时运行 |
|---|---|
| cron | 按 cron 表达式定时 |
| `event-network` | 网络变化时 |
| `event-interaction` | 手动运行 |

cron 任务行的表达式为五或六段，字段只由字母、数字与
`*?/,-#` 组成；脚本含 `.js` 或 `://`。

脚本后的参数以逗号分隔，逐个 `名=值`：

| 参数 | 取值 | 默认 |
|---|---|---|
| `tag` | 名字 | 脚本文件名 |
| `enabled` | `false` / 其他 | 启用 |

- `tag` 是任务显示名。
- `enabled` 取 `false` 时任务处于禁用状态，其他值对应启用状态。

任务的运行超时为 60 秒。
