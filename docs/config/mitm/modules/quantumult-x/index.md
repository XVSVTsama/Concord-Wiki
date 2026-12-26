---
description: "Concord MITM Quantumult X 片段：段与裸行、MITM 键、过滤规则、重写与任务行形。"
---

# Quantumult X 片段 {#quantumult-x}

Quantumult X 片段用 QX 的行格式描述 MITM 键、过滤规则、重写与任务。段头可以省略，也可以只写其中一段；读取时按每一行的行形决定去向，再按行在片段中的位置合并。下面先列出四类行和常见段头的示例，各主题的细节见后续页面。

### MITM 键 {#form-mitm-key}

```text
hostname = *.example.com
```

`键 = 值` 形式的设置行，可出现在裸行或 `[mitm]` 段内。

### 重写 {#form-rewrite}

```text
^https://ads\.example\.com/ url reject-dict
```

URL 正则后接 `url` 与具体类型；`url-and-header` 形式同时匹配请求头。

### 过滤规则 {#form-filter}

```text
host-suffix, ads.example.com, reject
```

逗号分隔的规则行，依次写类型、载荷与策略，之后可带选项。

### 任务 {#form-task}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

cron 表达式或 `event-network`、`event-interaction` 触发词后接脚本路径与可选参数。

### 行形与段名 {#form-and-section}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

段头写成 `[段名]`；段名本身不限制行形，段内行仍按行形归类。

## 段与裸行 {#sections}

```text
[rewrite_local]
[filter_local]
[task_local]
[mitm]
```

段头、裸行与合并顺序见[段与裸行](sections.md)。

## `[rewrite_local]` {#rewrite-local}

[`[rewrite_local]`](rewrite-local.md)

## `[filter_local]` {#filter-local}

[`[filter_local]`](filter-local.md)

## `[task_local]` {#task-local}

[`[task_local]`](task-local.md)

## MitM 段 {#mitm-section}

[MitM 段](mitm-section.md)

## MitM 解密键 {#mitm-keys}

裸行和 `[mitm]` 段都可写 `hostname`、`skip_validating_cert`、`skip_src_ip`；`hostname-disabled`、`h2`、`skip-server-cert-verify`、`client-source-address` 只能在 `[mitm]` 段内出现。各键的取值与默认值见下方页面。

[MitM 解密键](mitm.md)

## filter 过滤规则 {#filter}

[filter 过滤规则](filter.md)

## rewrite 重写 {#rewrite}

[rewrite 重写](rewrite.md)

## task 任务 {#task}

[task 任务](task.md)
