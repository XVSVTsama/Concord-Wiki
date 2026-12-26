---
description: "Concord MITM Loon 插件模块的结构、参数、规则、复写与脚本语法。"
---

# Loon 插件 {#loon}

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

Loon 插件把规则、复写、脚本和参数声明放在若干段中，作为模块附加到 Concord。插件可以同时写 `[General]`、`[Rule]`、`[Remote Rule]`、`[Rewrite]`、`[Host]`、`[Script]`、`[MITM]` 等段；每一行按 Loon 语法读取后并入配置对应的列表。

规则没有写策略时按 `DIRECT` 处理；写 `DIRECT` 或内置的 `REJECT` 系列时直接使用该策略，其他名字交给 `module-policy` 映射，映射不到时按同名出站查找。

## 参数 {#argument}

`[Argument]` 段的声明与引用规则见[参数](argument.md)。

## 通用配置别名与差异 {#general-aliases}

`[General]` 中各键与配置字段的对应关系见[通用配置别名与差异](general.md)。

## 规则 {#rule-remote-rule}

`[Rule]` 行的匹配规则、策略省略与选项说明见[规则](rule.md)。

## 远程规则集 {#remote-rule}

`[Remote Rule]` 段接受哪些参数、行如何启用见[远程规则集](remote-rule.md)。

## 复写（旧版语法） {#rewrite-legacy}

`reject`、`header-add`、`mock-response-body` 等旧式 `[Rewrite]` 动作见[复写（旧版语法）](rewrite-legacy.md)。

## 复写（新版语法） {#rewrite-new}

`request if … then …` 与 `response if … then …` 形式的 `[Rewrite]` 行见[复写（新版语法）](rewrite-new.md)。

## 脚本（新版语法） {#script-new}

`request`、`response`、`cron`、`generic`、`network-changed` 等脚本行的写法见[脚本（新版语法）](script.md)。
