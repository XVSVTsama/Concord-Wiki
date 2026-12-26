# `[task_local]` {#task-local}

`[task_local]` 是任务行的常用段头；段内任何行同样由行形决定归属。

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

### 行形判定 {#task-local-forms}

段内各行按行形读取：任务行进入 `mitm.script`，过滤规则行进入规则表，重写行进入对应的重写列表。

### 省略时 {#task-local-omitted}

任务行也可以省略本段，直接写成裸行或放进另外两个 `_local` 段，解析结果一致。

### 任务行 {#task-local-task}

这里的任务行会进入 `mitm.script`，行首的 cron 表达式、`event-network` 或 `event-interaction` 决定触发方式；详情见[任务](task.md)。

### 过滤规则行与重写行 {#task-local-other}

本段中的过滤规则行进入规则表，重写行进入重写列表，不会仅因段名是 `task_local` 就被当作任务。

### MITM 键行 {#task-local-mitm-key}

MITM 键行不在这里读取；写进本段会按不可读行忽略；这类键行只在裸行与 `[mitm]` 段读取。
