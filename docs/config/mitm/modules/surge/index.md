---
description: "Concord MITM Surge 模块（.sgmodule）：段、键与规则语法说明。"
---

# <span class="concord-new-title">Surge 模块（.sgmodule）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#surge}

Surge 模块是分段文本文件，内容包括规则、重写与脚本。
`#!` 行声明名称、参数等信息；`[段名]` 之下为逐行内容。例子：

```text
#!name=Example
#!arguments=host:api.example.com,on:true
[General]
always-real-ip = %APPEND% *.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

- `{{{host}}}` 的最终内容为参数 `host` 的值（缺省 `api.example.com`）
  （[`#!arguments`](arguments.md#arguments)）。
- `[General]` 的列表以 `%APPEND%` 接在配置对应列表之后。
- `[Rule]` 的规则排在配置自身规则之前。
- `[MITM]` 要求解密 `api.example.com`；脚本文件从 URL 在后台抓取。

段包括 `[General]`、`[Host]`、`[Rule]`、`[IP Rewrite]`、
`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`、
`[MITM]`、`[Script]`、`[Ruleset <名称>]`。
同段的其他格式别名键与本段键同样生效
（[Loon 插件](../loon/index.md)、[Quantumult X 片段](../quantumult-x/index.md)）。
`[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 是 Loon 的段，
`[rewrite_local]` 等是 Quantumult X 的段；这些段的内容同样生效。
展示键、需求表达式与各段的最终位置顺序：[模块总览](../index.md)。

| 段 | 内容 | 链接 |
|---|---|---|
| `#!arguments` | 参数声明与 `{{{名}}}` 引用 | [#!arguments](arguments.md#arguments) |
| `[General]` | DNS 服务器、代理绕过、TUN 路由等网络设置键 | [General](general.md#general) |
| `[Host]` | 域名到 IP、别名域名、DNS 服务器或 `dns` 脚本的目标 | [Host](host.md#host) |
| `[Rule]` | 类型、载荷、策略与选项组成的规则行 | [Rule](rule.md#rule) |
| `[Ruleset <名称>]` | 无策略规则组成的内联集 | [Ruleset](rule.md#ruleset) |
| `[IP Rewrite]` | 地址或前缀的 `reject`、`drop` 动作 | [IP Rewrite](rule.md#ip-rewrite) |
| `[URL Rewrite]` | URL 改写、重定向与拒绝动作行 | [URL Rewrite](rewrite.md#url-rewrite) |
| `[Header Rewrite]` | 请求与响应头部改写行 | [Header Rewrite](rewrite.md#header-rewrite) |
| `[Body Rewrite]` | 请求与响应正文改写行 | [Body Rewrite](rewrite.md#body-rewrite) |
| `[Map Local]` | URL 命中时返回固定数据的行 | [Map Local](rewrite.md#map-local) |
| `[MITM]` | `hostname`、`hostname-disabled`、`h2`、`skip-server-cert-verify`、`client-source-address` 键 | [MITM](mitm.md#mitm) |
| `[Script]` | `http-request`、`http-response`、`cron`、`event`、`generic`、`rule`、`dns` 类型的脚本行 | [Script](script.md#script) |
