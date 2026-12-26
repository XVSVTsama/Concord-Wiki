---
description: "Concord 的 Surge 模块语法与常用段说明。"
---

# Surge 模块 {#surge}

Surge 模块按 INI 风格书写段与键，加载后其中的内容会并入配置里的同名段。规则、重写、脚本等依赖先后顺序的段，保持模块文件里的出现次序执行。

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

## 模块头部 {#module-header}

`#!name` 用于给模块命名。要声明可替换的参数，可写 `#!arguments`，随后在模块正文里通过 `{{{name}}}` 插入取值；如果未传入某个参数，就采用它声明时的默认值。

## 支持的段 {#sections}

| 段 | 用途 |
| --- | --- |
| `[General]` | DNS、代理绕过、虚拟接口一类全局设置 |
| `[Host]` | 在本机维护的 DNS 映射 |
| `[Rule]` | 流量分流规则 |
| `[Ruleset <name>]` | 段内定义的规则集 |
| `[IP Rewrite]` | 映射为带 `REJECT` 或 `REJECT-DROP` 的 `IP-CIDR`/`IP-CIDR6` 规则 |
| `[URL Rewrite]` | 改写 URL、返回重定向或拒绝请求 |
| `[Header Rewrite]` | 改写 HTTP 请求头或响应头 |
| `[Body Rewrite]` | 改写 HTTP 请求正文或响应正文 |
| `[Map Local]` | 直接返回本地模拟的响应 |
| `[MITM]` | 提供 HTTPS 解密 |
| `[Script]` | 声明 JavaScript 脚本及其触发方式 |

无法识别的段只会被记为未识别项供展示，不会进入生效配置，也不会改变行为。`#!tag` 在 Surge 模块中不写入元数据，分类由 `#!category` 等展示字段提供，二者都不参与匹配。HTTP 相关处理只覆盖经过 HTTP 引擎的流量；要处理 HTTPS，必须先在 `[MITM]` 中为该主机启用解密。

## 目录 {#directory}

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