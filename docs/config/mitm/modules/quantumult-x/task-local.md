# <span class="concord-new-title">`[task_local]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#task-local}

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">行形判定</span> {#task-local-forms}

段内各行按过滤规则、重写、任务三种行形判定。

### <span class="concord-new-title">省略时</span> {#task-local-omitted}

任务行也可以写成裸行，或写在另外两个 `_local` 段内。作用相同。

### <span class="concord-new-title">任务行</span> {#task-local-task}

任务行进入 `mitm.script`。触发方式为 cron 表达式、网络变化或手动触发，见[任务](task.md)。

### <span class="concord-new-title">过滤规则行与重写行</span> {#task-local-other}

段内的过滤规则行进入规则表。重写行进入重写列表。

### <span class="concord-new-title">MITM 键行</span> {#task-local-mitm-key}

MITM 键行写在裸行或 `[mitm]` 段中判定。
