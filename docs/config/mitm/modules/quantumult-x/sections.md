# <span class="concord-new-title">段与裸行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#sections}

段名不分大小写，段头为单独一行的 `[段名]`，段名两侧的空格不计。
空行与注释行不产生作用。

| 位置 | 行的作用 |
|---|---|
| 第一个段之前的裸行 | 四种行形各自产生对应作用 |
| `[rewrite_local]`、`[filter_local]`、`[task_local]` | 各行按其行形产生对应作用 |
| `[mitm]` | `键 = 值` 形式的 MITM 键产生对应作用 |

四种行形是 MITM 键、过滤规则、重写与任务。行形决定一行落入
配置的哪个列表，所在段名不改变行形的作用：`[rewrite_local]`
内的过滤规则行仍进入规则表，`[filter_local]` 内的重写行仍
进入对应的重写列表。各列表内部保持行在片段中的先后顺序。

## <span class="concord-new-title">裸行</span> {#bare-lines}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

- 取值：第一个段头之前的每一行，按 MITM 键、过滤规则、重写、
  任务四种行形判定。
- 省略时：没有裸行的片段，各行由所在段判定，作用不变。

裸行中的 MITM 键为 `hostname`、`skip_validating_cert` 与
`skip_src_ip`，见 [MITM 键](mitm.md)。过滤规则、重写与任务行
分别见[过滤规则](filter.md)、[重写](rewrite.md)与
[任务](task.md)。裸行与段内行进入同一批列表，顺序按行在
片段中的位置计，不按位置类别分组。

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

- 取值：段内各行按过滤规则、重写、任务三种行形判定。
- 省略时：重写行也可以写成裸行，或写在另外两个 `_local`
  段内，作用相同。

段名中的 `rewrite` 不限定行形：上例第二行是过滤规则，进入
规则表并排在配置规则之前；第一行进入 `mitm.url-rewrite`。
MITM 键行写在裸行或 `[mitm]` 段中判定。

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

- 取值：段内各行按过滤规则、重写、任务三种行形判定。
- 省略时：过滤规则行也可以写成裸行，或写在另外两个
  `_local` 段内，作用相同。

过滤规则行进入规则表，排在配置规则之前，行与行之间保持
片段中的顺序，见[过滤规则](filter.md)。段内的重写行与
任务行分别进入重写列表与 `mitm.script`。MITM 键行写在
裸行或 `[mitm]` 段中判定。

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

- 取值：段内各行按过滤规则、重写、任务三种行形判定。
- 省略时：任务行也可以写成裸行，或写在另外两个 `_local`
  段内，作用相同。

任务行进入 `mitm.script`，按 cron 表达式、网络变化或手动
触发运行，见[任务](task.md)。段内的过滤规则行与重写行
分别进入规则表与重写列表。MITM 键行写在裸行或 `[mitm]`
段中判定。

## <span class="concord-new-title">`[mitm]`</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

- 取值：段内各行是 `键 = 值` 形式的 MITM 键，键名不分
  大小写。
- 省略时：`hostname`、`skip_validating_cert` 与
  `skip_src_ip` 也可以写成裸行；其余键位于本段内。

`[mitm]` 的作用同 Surge 的 `[MITM]`：各键分别落入
`mitm.hostname`、`mitm.hostname-disabled`、`mitm.h2`、
`mitm.skip-server-cert-verify-hostname` 与
`mitm.client-source-address`，键的取值与默认见
[MITM 键](mitm.md)。

其他段的作用同 [Surge 模块](../surge/index.md)。
