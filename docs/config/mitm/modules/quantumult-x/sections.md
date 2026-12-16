# <span class="concord-new-title">段与裸行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#sections}

### <span class="concord-new-title">段头</span> {#section-header}

```text
[rewrite_local]
```

段名不分大小写，段名两侧的空格不计。

### <span class="concord-new-title">空行与注释行</span> {#empty-and-comment}

空行不产生作用。注释行不产生作用。

### <span class="concord-new-title">四种行形</span> {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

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
