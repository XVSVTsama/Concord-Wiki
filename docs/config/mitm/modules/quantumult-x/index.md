---
description: "Concord MITM Quantumult X 片段：段与裸行、MITM 键、过滤规则、重写与任务行形。"
---

# <span class="concord-new-title">Quantumult X 片段</span> <span class="concord-new-badge">✦ Concord 新增</span> {#quantumult-x}

### <span class="concord-new-title">MITM 键</span> {#form-mitm-key}

```text
hostname = *.example.com
```

### <span class="concord-new-title">重写</span> {#form-rewrite}

```text
^https://ads\.example\.com/ url reject-dict
```

把广告接口的响应换成空 JSON 对象。

### <span class="concord-new-title">过滤规则</span> {#form-filter}

```text
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">任务</span> {#form-task}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">行形与段名</span> {#form-and-section}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

行形的作用不随所在段名改变。

## <span class="concord-new-title">段与裸行</span> {#sections}

```text
[rewrite_local]
[filter_local]
[task_local]
[mitm]
```

各段与第一个段之前的裸行中，各行按行形产生作用。

[段与裸行](sections.md)

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

[`[rewrite_local]`](rewrite-local.md)

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

[`[filter_local]`](filter-local.md)

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

[`[task_local]`](task-local.md)

## <span class="concord-new-title">MitM 段</span> {#mitm-section}

[MitM 段](mitm-section.md)

## <span class="concord-new-title">MitM 解密键</span> {#mitm-keys}

裸行与 `[mitm]` 段内的 MITM 键：

- `hostname`
- `skip_validating_cert`
- `skip_src_ip`
- `hostname-disabled`
- `h2`
- `skip-server-cert-verify`
- `client-source-address`

[MitM 解密键](mitm.md)

## <span class="concord-new-title">filter 过滤规则</span> {#filter}

按域名、IP 等条件决定连接策略的过滤规则行形与类型。

[filter 过滤规则](filter.md)

## <span class="concord-new-title">rewrite 重写</span> {#rewrite}

URL 命中的请求或响应重写：行形、类型与脚本重写。

[rewrite 重写](rewrite.md)

## <span class="concord-new-title">task 任务</span> {#task}

定时、网络变化与手动触发的任务行形与参数。

[task 任务](task.md)
