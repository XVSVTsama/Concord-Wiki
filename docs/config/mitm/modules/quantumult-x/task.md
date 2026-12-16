# <span class="concord-new-title">任务</span> <span class="concord-new-badge">✦ Concord 新增</span> {#task}

任务让脚本定时运行，或在网络变化时、手动触发时运行。三种行形：

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

脚本是远程 URL 或相对路径（模块附件），取第一个逗号之前的
部分。脚本后的参数以逗号分隔，逐个 `名=值`，参数名不分
大小写，按出现顺序判定。任务落入 `mitm.script`，运行超时
为 60 秒。

| 行形 | 何时运行 | 落入 |
|---|---|---|
| cron | 按 cron 表达式定时 | `mitm.script` 的 `cron` 类 |
| `event-network` | 网络变化时 | `mitm.script` 的 `event` 类 |
| `event-interaction` | 手动运行 | `mitm.script` 的 `generic` 类 |

| 参数 | 取值 | 默认 |
|---|---|---|
| `tag` | 名字 | 脚本文件名 |
| `enabled` | `false` / 其他 | 启用 |

## <span class="concord-new-title">`cron`</span> {#cron}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

- 取值：行首是五段或六段的 cron 表达式，其后是脚本。五段
  依次为分、时、日、月、周；六段时首段为秒。各段只由字母、
  数字与 `*?/,-#` 组成，可写 `*`、`?`、单值、逗号列表、
  `a-b` 范围与 `/步长`；月可写 `jan` 至 `dec`，周可写
  `sun` 至 `sat`，周的 `0` 与 `7` 都是周日。脚本含 `.js`
  或 `://`。
- 省略时：表达式与脚本必填，无默认时刻。

落入 `mitm.script` 的 `cron` 类，按设备本地时间定时运行；
日与周都限定时，任一命中即运行。设备休眠错过多个时刻时，
醒来只补跑一次；上一次还没跑完时，本次跳过。脚本中
`$cronexp` 是本行的 cron 表达式原文。本类任务也可手动
运行。

## <span class="concord-new-title">`event-network`</span> {#event-network}

```text
event-network https://cdn.test/on-network.js, tag=Network
```

- 取值：行首字面 `event-network`（不分大小写），其后是脚本。
- 省略时：脚本必填。

落入 `mitm.script` 的 `event` 类，事件为 `network-changed`：
网络变化时运行，脚本中 `$event.name` 是事件名。本类任务也
可手动运行，手动运行时 `$event.name` 为 `"manually"`。

## <span class="concord-new-title">`event-interaction`</span> {#event-interaction}

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

- 取值：行首字面 `event-interaction`（不分大小写），其后是
  脚本。
- 省略时：脚本必填。

落入 `mitm.script` 的 `generic` 类：以任务名手动运行时
运行，手动运行时 `$trigger` 为 `"button"`。任务名由 `tag`
参数给出，未给时为脚本文件名。

## <span class="concord-new-title">`tag`</span> {#tag}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

- 取值：任务显示名，取 `tag=` 之后到下一个逗号之前的文字；
  值中可含 `=`。
- 默认：脚本文件名，即脚本路径的文件名部分，路径中的 `?`、
  `#` 之后部分不计入名字。

`tag` 是任务在列表与手动运行时的名字。`tag` 写空时名字
保持脚本文件名；写多次时以最后一个非空值为准。参数名不分
大小写。

## <span class="concord-new-title">`enabled`</span> {#enabled}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

- 取值：`false`（不分大小写）为禁用；其他值对应启用状态。
- 默认：启用。

`enabled=false` 时本行任务处于禁用状态，不进入
`mitm.script` 的运行列表。参数按出现顺序判定，本参数位于
`tag` 之前或之后作用相同。参数名不分大小写。
