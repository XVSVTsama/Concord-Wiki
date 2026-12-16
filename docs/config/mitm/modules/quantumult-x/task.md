# <span class="concord-new-title">任务</span> <span class="concord-new-badge">✦ Concord 新增</span> {#task}

任务让脚本定时运行，或在网络变化时、手动触发时运行。三种行形：

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

### <span class="concord-new-title">脚本</span> {#script}

脚本是远程 URL 或相对路径（模块附件）。取第一个逗号之前的部分。

### <span class="concord-new-title">参数</span> {#parameters}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

脚本后的参数以逗号分隔，逐个 `名=值`。参数名不分大小写，按出现顺序判定。

### <span class="concord-new-title">`mitm.script`</span> {#task-target}

任务落入 `mitm.script`。运行超时为 60 秒。

## <span class="concord-new-title">`cron`</span> {#cron}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

### <span class="concord-new-title">五段表达式</span> {#cron-five}

```text
<分> <时> <日> <月> <周> <脚本>
```

行首是五段的 cron 表达式，其后是脚本。五段依次为分、时、日、月、周。

### <span class="concord-new-title">六段表达式</span> {#cron-six}

```text
<秒> <分> <时> <日> <月> <周> <脚本>
```

六段时首段为秒。其后是脚本。

### <span class="concord-new-title">段的字符</span> {#cron-chars}

各段只由字母、数字与 `*?/,-#` 组成。

### <span class="concord-new-title">段的写法</span> {#cron-forms}

各段可写：

- `*`
- `?`
- 单值
- 逗号列表
- `a-b` 范围
- `/步长`

### <span class="concord-new-title">月与周的名称</span> {#cron-names}

```text
0 9 * jan * https://cdn.test/daily.js
0 9 * * mon-fri https://cdn.test/weekday.js
```

月可写 `jan` 至 `dec`。周可写 `sun` 至 `sat`。

### <span class="concord-new-title">周的 `0` 与 `7`</span> {#cron-sunday}

周的 `0` 与 `7` 都是周日。

### <span class="concord-new-title">脚本形态</span> {#cron-script}

脚本含 `.js` 或 `://`。

### <span class="concord-new-title">省略时</span> {#cron-omitted}

表达式与脚本必填。无默认时刻。

### <span class="concord-new-title">`cron` 类</span> {#cron-kind}

落入 `mitm.script` 的 `cron` 类。按设备本地时间定时运行。

### <span class="concord-new-title">日与周都限定时</span> {#cron-day-weekday}

日与周都限定时，任一命中即运行。

### <span class="concord-new-title">设备休眠时</span> {#cron-sleep}

设备休眠错过多个时刻时，醒来只补跑一次。

### <span class="concord-new-title">上一次未跑完时</span> {#cron-overlap}

上一次还没跑完时，本次跳过。

### <span class="concord-new-title">`$cronexp`</span> {#cron-cronexp}

脚本中 `$cronexp` 是本行的 cron 表达式原文。

### <span class="concord-new-title">手动运行</span> {#cron-manual}

本类任务也可手动运行。

## <span class="concord-new-title">`event-network`</span> {#event-network}

```text
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">行首</span> {#event-network-head}

行首是字面 `event-network`，不分大小写。其后是脚本。

### <span class="concord-new-title">省略时</span> {#event-network-omitted}

脚本必填。

### <span class="concord-new-title">`event` 类</span> {#event-network-kind}

落入 `mitm.script` 的 `event` 类。事件为 `network-changed`。

### <span class="concord-new-title">网络变化时</span> {#event-network-run}

网络变化时运行。脚本中 `$event.name` 是事件名。

### <span class="concord-new-title">手动运行</span> {#event-network-manual}

本类任务也可手动运行。手动运行时 `$event.name` 为 `"manually"`。

## <span class="concord-new-title">`event-interaction`</span> {#event-interaction}

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

### <span class="concord-new-title">行首</span> {#event-interaction-head}

行首是字面 `event-interaction`，不分大小写。其后是脚本。

### <span class="concord-new-title">省略时</span> {#event-interaction-omitted}

脚本必填。

### <span class="concord-new-title">`generic` 类</span> {#event-interaction-kind}

落入 `mitm.script` 的 `generic` 类。

### <span class="concord-new-title">手动运行</span> {#event-interaction-run}

以任务名手动运行时运行。手动运行时 `$trigger` 为 `"button"`。

### <span class="concord-new-title">任务名</span> {#event-interaction-name}

任务名由 `tag` 参数给出。未给时为脚本文件名。

## <span class="concord-new-title">`tag`</span> {#tag}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">取值</span> {#tag-value}

取值是任务显示名，取 `tag=` 之后到下一个逗号之前的文字。值中可含 `=`。

### <span class="concord-new-title">默认</span> {#tag-default}

默认是脚本文件名，即脚本路径的文件名部分。路径中的 `?`、`#` 之后部分不计入名字。

### <span class="concord-new-title">名字用途</span> {#tag-use}

`tag` 是任务在列表与手动运行时的名字。

### <span class="concord-new-title">写空时</span> {#tag-empty}

`tag` 写空时，名字保持脚本文件名。

### <span class="concord-new-title">写多次时</span> {#tag-repeated}

写多次时，以最后一个非空值为准。

### <span class="concord-new-title">参数名大小写</span> {#tag-case}

参数名不分大小写。

## <span class="concord-new-title">`enabled`</span> {#enabled}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

### <span class="concord-new-title">`false`</span> {#enabled-false}

`false` 不分大小写，为禁用。其他值对应启用状态。

### <span class="concord-new-title">默认</span> {#enabled-default}

默认启用。

### <span class="concord-new-title">禁用时</span> {#enabled-disabled}

`enabled=false` 时本行任务处于禁用状态。不进入 `mitm.script` 的运行列表。

### <span class="concord-new-title">与 `tag` 的位置</span> {#enabled-position}

```text
0 9 * * * https://cdn.test/daily.js, enabled=false, tag=Daily
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

参数按出现顺序判定。本参数位于 `tag` 之前或之后作用相同。

### <span class="concord-new-title">参数名大小写</span> {#enabled-case}

参数名不分大小写。
