# <span class="concord-new-title">`[filter_local]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#filter-local}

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
