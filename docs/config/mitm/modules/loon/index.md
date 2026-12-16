---
description: "Concord MITM Loon 插件：[Argument] 参数、[Rewrite] 旧式与新式行、新式脚本行。"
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

参数值可在模块设置中更改，`{host}` 替换为参数 `host` 的值；`[Rule]` 行未写策略时策略为 `DIRECT`。`[General]` 的 Surge 键、`[Rule]` 的基本写法与 `[Script]` 的旧式行在 [Surge 模块](../surge/index.md) 中；元数据中没有 `#!category` 时，`#!tag=<分类>` 是分类展示文字。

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
