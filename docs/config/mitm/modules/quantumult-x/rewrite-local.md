# <span class="concord-new-title">`[rewrite_local]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-local}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">行形判定</span> {#rewrite-local-forms}

### <span class="concord-new-title">省略时</span> {#rewrite-local-omitted}

重写行也可以写成裸行，或写在另外两个 `_local` 段内，作用相同。

### <span class="concord-new-title">段名不限定行形</span> {#rewrite-local-name}

### <span class="concord-new-title">过滤规则行</span> {#rewrite-local-filter}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

过滤规则行进入规则表，位置排在配置规则之前。

### <span class="concord-new-title">重写行</span> {#rewrite-local-rewrite}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
```

URL 重写进入 `mitm.url-rewrite`；头部重写、正文重写、Map Local 与脚本分别进入 `mitm.header-rewrite`、`mitm.body-rewrite`、`mitm.map-local`、`mitm.script`。

### <span class="concord-new-title">MITM 键行</span> {#rewrite-local-mitm-key}
