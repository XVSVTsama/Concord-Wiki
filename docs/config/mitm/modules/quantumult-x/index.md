---
description: "Concord MITM Quantumult X 片段：段与裸行、MITM 键、过滤规则、重写与任务行形。"
---

# <span class="concord-new-title">Quantumult X 片段</span> <span class="concord-new-badge">✦ Concord 新增</span> {#quantumult-x}

Quantumult X 片段包含解密主机、过滤规则、重写和定时任务四种行形：

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

- 第一行是 **MITM 键**：要解密的主机。
- 第二行是**重写**：把广告接口的响应换成空 JSON 对象。
- 第三行是**过滤规则**：拒绝这个域名后缀。
- 第四行是**任务**：每天 9 点运行一个脚本。

四种行形的作用不随所在段名改变：
`[rewrite_local]` 内的过滤规则行仍产生过滤作用。

## <span class="concord-new-title">段与裸行</span> {#sections}

`[rewrite_local]`、`[filter_local]`、`[task_local]`、`[mitm]`
与第一个段之前的裸行中，各行按行形产生的作用。

[段与裸行](sections.md)

## <span class="concord-new-title">MitM 解密键</span> {#mitm-keys}

裸行与 `[mitm]` 段内的 MITM 键：`hostname`、
`skip_validating_cert`、`skip_src_ip`、`hostname-disabled`、
`h2`、`skip-server-cert-verify`、`client-source-address`。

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
