---
description: "Concord 的 Surge 模块语法与常用段说明。"
---

# <span class="concord-new-title">Surge 模块</span> {#surge}

Surge 模块使用 INI 风格的段和键，模块内容会合并到配置的同名段。规则、重写和脚本等有顺序的段按文件中的顺序处理。

```text
#!name=Example
#!arguments=host:api.example.com
[General]
dns-server = system
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = *.example.com
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## 模块头部
#module-header

`#!name` 设置模块名称。Concord 支持用 `#!arguments` 声明模块参数，并在正文中使用 `{{{name}}}` 引用；未提供参数时使用声明的默认值。

## 支持的段
#sections

| 段 | 用途 |
| --- | --- |
| `[General]` | DNS、代理绕过、虚拟接口等全局设置 |
| `[Host]` | 本地 DNS 映射 |
| `[Rule]` | 分流规则 |
| `[Ruleset <name>]` | 内联规则集 |
| `[IP Rewrite]` | VIF 的 IP 包处理 |
| `[URL Rewrite]` | URL 改写、重定向和拒绝 |
| `[Header Rewrite]` | HTTP 请求或响应头改写 |
| `[Body Rewrite]` | HTTP 请求或响应正文改写 |
| `[Map Local]` | 返回本地模拟响应 |
| `[MITM]` | HTTPS 解密 |
| `[Script]` | JavaScript 脚本触发器 |

未识别的段会被保留，但不会改变 Surge 的行为。HTTP 相关功能只处理经过 HTTP 引擎的流量；HTTPS 必须先在 `[MITM]` 中启用对应主机。

## 目录
#directory

- [参数声明](arguments.md#arguments)
- [通用设置](general.md#general)
- [本地 DNS 映射](host.md#host)
- [规则](rule.md#rule)
- [规则集](ruleset.md#ruleset)
- [IP 重写](ip-rewrite.md#ip-rewrite)
- [URL 重写](url-rewrite.md#url-rewrite)
- [头部重写](header-rewrite.md#header-rewrite)
- [正文重写](body-rewrite.md#body-rewrite)
- [本地文件映射](map-local.md#map-local)
- [HTTPS 解密](mitm.md#mitm)
- [脚本](script.md#script)