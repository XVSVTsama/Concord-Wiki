# `[filter_local]` {#filter-local}

`[filter_local]` 是过滤规则的常用段头。它只标记位置，段内的行仍由行形决定去向。

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### 行形判定 {#filter-local-forms}

段内各行仍按行形分拣：过滤规则行进入规则表，重写行进入相应的重写列表，任务行进入 `mitm.script`；其余无法识别的行被忽略。

### 省略时 {#filter-local-omitted}

这个段可以省略：过滤规则行写成裸行，或放进另外两个 `_local` 段，效果相同。

### 过滤规则行 {#filter-local-filter}

过滤规则行会进入规则表，整体排在配置规则之前，彼此保持片段中的顺序；写法见[过滤规则](filter.md)。

### 重写行与任务行 {#filter-local-other}

若本段中出现重写行或任务行，它们按行形分别进入重写列表和 `mitm.script`，不会因段名而改变。

### MITM 键行 {#filter-local-mitm-key}

MITM 键行不在这里读取：`hostname = …` 之类的键写进本段会按不可读行忽略；这类键行只在裸行与 `[mitm]` 段读取。
