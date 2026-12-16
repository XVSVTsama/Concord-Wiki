# <span class="concord-new-title">`[rewrite_local]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-local}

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
