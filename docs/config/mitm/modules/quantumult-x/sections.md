# 段与裸行 {#sections}

一个 Quantumult X 片段既可以包含以 `[段名]` 开头的段，也可以只写未归段的行（裸行）。段头与行的作用分开：段头标记所处段，行形决定它进入哪个列表。

### 段头 {#section-header}

```text
[rewrite_local]
```

段头必须整行写成 `[段名]`，名称两侧的空格会去掉，内部不能再包含 `]`；比较段名时不区分大小写。

### 空行与注释行 {#empty-and-comment}

空行以及以 `#`、`;`、`//` 开头的注释行不产生任何配置项；每行最前面的空白在读取前会被去掉。

### 四种行形 {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

这四行依次对应 MITM 键、过滤规则、重写和任务。每类行都有可独立识别的写法，因此不依赖段头也能归类。

### 行形决定列表 {#form-decides-list}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
[filter_local]
^https://ads\.example\.com/ url reject-dict
```

在 `[rewrite_local]`、`[filter_local]`、`[task_local]` 三个段中，段名不限制行形：过滤规则行仍会进入规则表，重写行仍进入对应的重写列表，任务行仍进入脚本列表。`[mitm]` 段是例外，它只读取 MITM 键；反过来，MITM 键行写进上面三个 `_local` 段也会被忽略。

### 列表内顺序 {#order-in-list}

行按其在片段中的先后顺序进入各自列表，裸行与段内行混排时同样按原文位置计。片段定义的重写与脚本行接在配置自身同类行之后；规则行则放在配置规则之前。主机列表另有插入位置标记，见 MITM 键页面。

## 裸行 {#bare-lines}

首个段头出现之前的有效行是裸行；一个片段也可以完全没有段头，全部由裸行组成。裸行与写在段内的同类行作用相同，区别只在位置。

### 位置 {#bare-position}

第一个段头之前的所有有效行都属于裸行；一旦遇到段头，之后的行就属于该段，不会再回到裸行。

### 行形判定 {#bare-forms}

裸行靠行形识别：`名 = 值` 且键是 MITM 键的行属于 MITM 键；首段是过滤类型的逗号行属于过滤规则；以 `event-` 开头，或由五/六段 cron 表达式接脚本的行属于任务；第二个空白词是 `url` 且后面还有类型，或行中含有 ` url-and-header ` 的行属于重写。

### 省略时 {#bare-omitted}

片段可以没有任何裸行，只写段头和段内行；各行仍按所在段与行形读取，效果与写成裸行相同，但 MITM 键行不能写进 `_local` 段。

### 裸行中的 MITM 键 {#bare-mitm-keys}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

能作为裸行书写的解密键及其取值见 [MITM 键](mitm.md)。

### 其余行形 {#bare-other-forms}

过滤规则行、重写行与任务行的写法分别见[过滤规则](filter.md)、[重写](rewrite.md)和[任务](task.md)。

### 合并顺序 {#bare-order}

裸行与段内行会进入同一批列表，先后完全按各行在原文中的位置排列，不会按裸行、段内行分组重排。
