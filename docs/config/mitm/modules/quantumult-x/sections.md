# <span class="concord-new-title">段与裸行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#sections}

### <span class="concord-new-title">段头</span> {#section-header}

```text
[rewrite_local]
```

段头为单独一行的 `[段名]`。段名不分大小写，段名两侧的空格不计。

### <span class="concord-new-title">空行与注释行</span> {#empty-and-comment}

空行不产生作用。注释行不产生作用。

### <span class="concord-new-title">四种行形</span> {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

四种行形是 MITM 键、过滤规则、重写与任务。

### <span class="concord-new-title">行形决定列表</span> {#form-decides-list}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
[filter_local]
^https://ads\.example\.com/ url reject-dict
```

行形决定一行落入配置的哪个列表。所在段名不改变行形的作用：`[rewrite_local]` 内的过滤规则行仍进入规则表，`[filter_local]` 内的重写行仍进入对应的重写列表。

### <span class="concord-new-title">列表内顺序</span> {#order-in-list}

各列表内部保持行在片段中的先后顺序。

## <span class="concord-new-title">裸行</span> {#bare-lines}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">位置</span> {#bare-position}

第一个段头之前的每一行是裸行。

### <span class="concord-new-title">行形判定</span> {#bare-forms}

裸行按 MITM 键、过滤规则、重写、任务四种行形判定。

### <span class="concord-new-title">省略时</span> {#bare-omitted}

没有裸行的片段，各行由所在段判定。作用不变。

### <span class="concord-new-title">裸行中的 MITM 键</span> {#bare-mitm-keys}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

裸行中的 MITM 键为 `hostname`、`skip_validating_cert` 与 `skip_src_ip`，见 [MITM 键](mitm.md)。

### <span class="concord-new-title">其余行形</span> {#bare-other-forms}

过滤规则、重写与任务行分别见[过滤规则](filter.md)、[重写](rewrite.md)与[任务](task.md)。

### <span class="concord-new-title">合并顺序</span> {#bare-order}

裸行与段内行进入同一批列表。顺序按行在片段中的位置计，不按位置类别分组。

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">行形判定</span> {#rewrite-local-forms}

段内各行按过滤规则、重写、任务三种行形判定。

### <span class="concord-new-title">省略时</span> {#rewrite-local-omitted}

重写行也可以写成裸行，或写在另外两个 `_local` 段内。作用相同。

### <span class="concord-new-title">段名不限定行形</span> {#rewrite-local-name}

段名中的 `rewrite` 不限定行形。

### <span class="concord-new-title">过滤规则行</span> {#rewrite-local-filter}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

过滤规则行进入规则表。位置排在配置规则之前。

### <span class="concord-new-title">重写行</span> {#rewrite-local-rewrite}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
```

重写行进入 `mitm.url-rewrite`。

### <span class="concord-new-title">MITM 键行</span> {#rewrite-local-mitm-key}

MITM 键行写在裸行或 `[mitm]` 段中判定。

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">行形判定</span> {#filter-local-forms}

段内各行按过滤规则、重写、任务三种行形判定。

### <span class="concord-new-title">省略时</span> {#filter-local-omitted}

过滤规则行也可以写成裸行，或写在另外两个 `_local` 段内。作用相同。

### <span class="concord-new-title">过滤规则行</span> {#filter-local-filter}

过滤规则行进入规则表，排在配置规则之前。行与行之间保持片段中的顺序，见[过滤规则](filter.md)。

### <span class="concord-new-title">重写行与任务行</span> {#filter-local-other}

段内的重写行进入重写列表。任务行进入 `mitm.script`。

### <span class="concord-new-title">MITM 键行</span> {#filter-local-mitm-key}

MITM 键行写在裸行或 `[mitm]` 段中判定。

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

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

## <span class="concord-new-title">`[mitm]`</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### <span class="concord-new-title">行形</span> {#mitm-form}

段内各行是 `键 = 值` 形式的 MITM 键。键名不分大小写。

### <span class="concord-new-title">省略时</span> {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`、`skip_validating_cert` 与 `skip_src_ip` 也可以写成裸行。其余键位于本段内。

### <span class="concord-new-title">同 Surge `[MITM]`</span> {#mitm-surge}

`[mitm]` 的作用同 Surge 的 `[MITM]`。

### <span class="concord-new-title">落入位置</span> {#mitm-targets}

各键分别落入：

- `mitm.hostname`
- `mitm.hostname-disabled`
- `mitm.h2`
- `mitm.skip-server-cert-verify-hostname`
- `mitm.client-source-address`

键的取值与默认见 [MITM 键](mitm.md)。

### <span class="concord-new-title">其他段</span> {#other-sections}

其他段的作用同 [Surge 模块](../surge/index.md)。
