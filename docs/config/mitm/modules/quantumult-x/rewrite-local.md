# `[rewrite_local]` {#rewrite-local}

`[rewrite_local]` 用来容纳重写行，但段名不改变行形：写在这里的过滤规则或任务行仍按自身类型解析。

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

### 行形判定 {#rewrite-local-forms}

段内的行仍靠行形识别：重写行按类型进入重写列表，过滤规则行进入规则表，任务行进入脚本列表。

### 省略时 {#rewrite-local-omitted}

这个段可以省略：重写行写成裸行，或放进另外两个 `_local` 段，作用不变。

### 段名不限定行形 {#rewrite-local-name}

`[rewrite_local]` 只标记所在位置，并不限制行的种类；过滤规则行在这里仍属于规则表，任务行仍属于脚本列表。

### 过滤规则行 {#rewrite-local-filter}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

过滤规则行进入规则表，排在配置自身规则之前。

### 重写行 {#rewrite-local-rewrite}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
```

重写行按类型分流：URL 重写进入 `mitm.url-rewrite`，头部重写进入 `mitm.header-rewrite`，正文重写进入 `mitm.body-rewrite`，Map Local 与 `echo-response` 进入 `mitm.map-local`，脚本行进入 `mitm.script`。

### MITM 键行 {#rewrite-local-mitm-key}

MITM 键行不在本段读取，遇到时作为不可读行忽略；这类键行只在裸行与 `[mitm]` 段读取。
