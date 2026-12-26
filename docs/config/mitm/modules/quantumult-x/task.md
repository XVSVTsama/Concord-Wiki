
# 任务 {#task}

Quantumult X 用任务行配置脚本的自动触发：行首写 cron 表达式或事件触发词，后面是脚本路径与可选参数。任务脚本最终进入 `mitm.script`。

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

### 脚本 {#script}

脚本路径取第一个逗号之前的文字：可以写远程 URL，也可以写模块附件中的相对路径；第一个逗号之后全部视为参数。

### 参数 {#parameters}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

脚本之后的文字按逗号拆成参数，通常写成 `名=值`，参数名不区分大小写、按出现顺序处理。只有 `tag`、`enabled`、`require-devices` 有实际作用，其余名字（例如 `img-url`）会被忽略；不带等号的片段会沿用前一个参数名作为它的值。参数名写成 `require-devices` 时整行不被采用。

### `mitm.script` {#task-target}

任务脚本进入 `mitm.script`，运行超时固定为 60 秒（Quantumult X 本身不设时限，这里采用 Concord 的最长任务时限）。

## `cron` {#cron}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

### 五段表达式 {#cron-five}

```text
<分> <时> <日> <月> <周> <脚本>
```

五段 cron 依次表示分、时、日、月、周，脚本路径写在最后。

### 六段表达式 {#cron-six}

```text
<秒> <分> <时> <日> <月> <周> <脚本>
```

六段 cron 在最前面多出秒字段，依次为秒、分、时、日、月、周，后面再接脚本。

### 段的字符 {#cron-chars}

合法表达式各段只由字母、数字以及 `*`、`?`、`/`、`,`、`-` 组成；`#` 不会被 cron 解析器接受。

### 段的写法 {#cron-forms}

每段可写 `*` 或 `?`、单个值、逗号分隔的列表、`a-b` 范围；步长用 `/` 接在范围、单值、`*` 或 `?` 之后。

### 月与周的名称 {#cron-names}

```text
0 9 * jan * https://cdn.test/daily.js
0 9 * * mon-fri https://cdn.test/weekday.js
```

月字段可用 `jan` 到 `dec` 的缩写，周字段可用 `sun` 到 `sat`；名称比较不区分大小写。

### 周的 `0` 与 `7` {#cron-sunday}

周字段中 `0` 和 `7` 都代表周日。

### 脚本形态 {#cron-script}

cron 行里的脚本字段必须含有 `.js` 或 `://`，否则不会被识别为任务行。

### 省略时 {#cron-omitted}

表达式与脚本都必须给出，没有默认运行时刻；缺少任一项时这一行无法被识别为 cron 任务。

### `cron` 类 {#cron-kind}

它被读取为 `mitm.script` 中的 cron 类任务，按设备本地时间定时触发。

### 日与周都限定时 {#cron-day-weekday}

日字段与周字段都限定了具体值时，只要其中一个条件满足就在该时刻运行。

### 设备休眠时 {#cron-sleep}

调度依据墙上时钟检查；设备休眠错过多个计划时刻时，恢复后只补跑一次，不会逐次补齐。

### 上一次未跑完时 {#cron-overlap}

同一任务的上一轮尚未结束时，本次到期会被跳过，并在日志中记为仍在运行。

### `$cronexp` {#cron-cronexp}

脚本拿到的 `$cronexp` 是本行 cron 表达式按空白拆分后再用单个空格连接得到的文本；连续空格和制表符会折叠为一个空格。

### 手动运行 {#cron-manual}

cron 任务也可以通过手动入口按任务名运行。

## `event-network` {#event-network}

```text
event-network https://cdn.test/on-network.js, tag=Network
```

### 行首 {#event-network-head}

行首的触发词 `event-network` 不区分大小写。

### 省略时 {#event-network-omitted}

触发词后面的脚本必须给出，这一行没有其他表达式可以省略。

### `event` 类 {#event-network-kind}

它成为 `mitm.script` 中的 event 类任务，事件名固定为 `network-changed`。

### 网络变化时 {#event-network-run}

网络发生变化时触发，脚本里的 `$event.name` 就是事件名。

### 手动运行 {#event-network-manual}

这类任务也能手动运行；手动触发时 `$event.name` 为 `manually`。

## `event-interaction` {#event-interaction}

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

### 行首 {#event-interaction-head}

行首触发词 `event-interaction` 同样不区分大小写。

### 省略时 {#event-interaction-omitted}

这一行同样必须给出脚本。

### `generic` 类 {#event-interaction-kind}

它被读取为 `mitm.script` 中的 generic 类任务，只在手动触发时运行。

### 手动运行 {#event-interaction-run}

从手动入口按任务名运行时执行，脚本拿到的 `$trigger` 为 `button`。

### 任务名 {#event-interaction-name}

任务名由 `tag` 参数指定；未写 `tag` 时使用脚本路径的文件名部分。

## `tag` {#tag}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### 取值 {#tag-value}

`tag=` 后面到下一个逗号之前的文字作为任务显示名，值里可以再包含 `=`。

### 默认 {#tag-default}

不写 `tag` 时使用脚本文件名：先去掉路径中 `?` 或 `#` 及其后的部分，再取最后一段。

### 名字用途 {#tag-use}

任务名用于界面显示，也是手动运行时按名查找的依据；同一个名字对应多个任务时，手动运行会因不唯一而失败。

### 写空时 {#tag-empty}

空的 `tag=` 不会修改当前名称；只有在没有其他非空 `tag` 时，名称才停留在脚本文件名。

### 写多次时 {#tag-repeated}

同一行多次写 `tag` 时，以最后一个非空值为准。

### 参数名大小写 {#tag-case}

参数名 `tag` 不区分大小写，`TAG=` 与 `tag=` 等价。

## `enabled` {#enabled}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

### `false` {#enabled-false}

值写成 `false`（不区分大小写）时禁用这一行；其他取值不会改变启用状态。

### 默认 {#enabled-default}

不写 `enabled` 时默认启用。

### 禁用时 {#enabled-disabled}

写 `enabled=false` 时任务保持禁用，不会加入 `mitm.script` 的运行列表。

### 与 `tag` 的位置 {#enabled-position}

```text
0 9 * * * https://cdn.test/daily.js, enabled=false, tag=Daily
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

参数按出现顺序处理，`enabled` 写在 `tag` 前或后效果相同。

### 参数名大小写 {#enabled-case}

参数名 `enabled` 不区分大小写，`ENABLED=` 与 `enabled=` 等价。
