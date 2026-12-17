---
description: "Concord MITM Loon 插件模块的结构、参数、规则、复写与脚本语法。"
---

# <span class="concord-new-title">Loon 插件</span> <span class="concord-new-badge">✦ Concord 新增</span> {#loon}

```text
#!name=Example
[Argument]
enabled = switch,true,tag=启用
host = input,api.example.com,tag=接口域名
[Rule]
DOMAIN-SUFFIX,example.com
[Rewrite]
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
[MITM]
hostname = api.example.com, ads.example.com
```

Loon 插件是规则、复写、脚本等配置的集合，可同时包含 `[General]`、`[Rule]`、`[Rewrite]`、`[Host]`、`[Script]` 与 `[MITM]`。插件规则未指定策略时默认为 `DIRECT`；插件规则可使用 `DIRECT`、`REJECT` 系列和 `PROXY`，其中 `PROXY` 表示用户选择的策略组。

## <span class="concord-new-title">参数</span> {#argument}

见[参数](argument.md)。

## <span class="concord-new-title">通用配置别名与差异</span> {#general-aliases}

见[通用配置别名与差异](general.md)。

## <span class="concord-new-title">规则</span> {#rule-remote-rule}

见[规则](rule.md)。

## <span class="concord-new-title">远程规则集</span> {#remote-rule}

见[远程规则集](remote-rule.md)。

## <span class="concord-new-title">复写（旧版语法）</span> {#rewrite-legacy}

见[复写（旧版语法）](rewrite-legacy.md)。

## <span class="concord-new-title">复写（新版语法）</span> {#rewrite-new}

见[复写（新版语法）](rewrite-new.md)。

## <span class="concord-new-title">脚本（新版语法）</span> {#script-new}

见[脚本（新版语法）](script.md)。
