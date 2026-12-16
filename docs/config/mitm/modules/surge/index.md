---
description: "Concord MITM Surge 模块（.sgmodule）：段、键与规则语法说明。"
---

# <span class="concord-new-title">Surge 模块</span> <span class="concord-new-badge">✦ Concord 新增</span> {#surge}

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

### <span class="concord-new-title">`{{{host}}}`</span>

`{{{host}}}` 的最终内容为参数 `host` 的值，缺省 `api.example.com`。

见 [`#!arguments`](arguments.md#arguments)。

### <span class="concord-new-title">`[General]` 的位置</span>

```text
[General]
always-real-ip = %APPEND% *.example.com
```

`[General]` 的列表以 `%APPEND%` 接在配置对应列表之后。

### <span class="concord-new-title">`[Rule]` 的位置</span>

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

`[Rule]` 的规则排在配置自身规则之前。

### <span class="concord-new-title">`[MITM]` 与 `[Script]`</span>

```text
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

`[MITM]` 要求解密 `api.example.com`。

脚本文件从 URL 在后台抓取。

## <span class="concord-new-title">段</span>

段包括：

- `[General]`
- `[Host]`
- `[Rule]`
- `[IP Rewrite]`
- `[URL Rewrite]`
- `[Header Rewrite]`
- `[Body Rewrite]`
- `[Map Local]`
- `[MITM]`
- `[Script]`
- `[Ruleset <名称>]`

### <span class="concord-new-title">同段的别名键</span>

同段的其他格式别名键与本段键同样生效。

见 [Loon 插件](../loon/index.md)、[Quantumult X 片段](../quantumult-x/index.md)。

### <span class="concord-new-title">其他格式的段</span>

- `[Rewrite]`
- `[Argument]`
- `[Remote Rule]`
- `[Plugin]`
- `[rewrite_local]`

`[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 是 Loon 的段。

`[rewrite_local]` 等是 Quantumult X 的段。

这些段的内容同样生效。

### <span class="concord-new-title">展示键、需求表达式与位置顺序</span>

展示键、需求表达式与各段的最终位置顺序见[模块总览](../index.md)。

## <span class="concord-new-title">参数声明</span> {#arguments}

见[参数声明](arguments.md#arguments)。

## <span class="concord-new-title">通用设置</span> {#general}

```text
[General]
dns-server = 223.5.5.5, system
skip-proxy = %INSERT% localhost, *.local
tun-excluded-routes = %APPEND% 192.168.0.0/16
```

`[General]` 包含 DNS 服务器、代理绕过、TUN 路由等网络设置键。

见[通用设置](general.md#general)。

## <span class="concord-new-title">本地 DNS 映射</span> {#host}

```text
[Host]
api.example.com = 1.2.3.4
api.example.com = alias.example.com
api.example.com = server:223.5.5.5
api.example.com = script:resolve
```

`[Host]` 的目标为域名对应的 IP、别名域名、DNS 服务器或 `dns` 脚本。

见[本地 DNS 映射](host.md#host)。

## <span class="concord-new-title">规则</span> {#rule}

见[规则](rule.md#rule)。

## <span class="concord-new-title">规则集</span> {#ruleset}

`[Ruleset <名称>]` 为无策略规则组成的内联集，见[规则集](ruleset.md#ruleset)。

## <span class="concord-new-title">IP 重写</span> {#ip-rewrite}

`[IP Rewrite]` 为地址或前缀的 `reject`、`drop` 动作，
见[IP 重写](ip-rewrite.md#ip-rewrite)。

## <span class="concord-new-title">URL 重写</span> {#url-rewrite}

`[URL Rewrite]` 为 URL 改写、重定向与拒绝动作行，
见[URL 重写](url-rewrite.md#url-rewrite)。

## <span class="concord-new-title">头部重写</span> {#header-rewrite}

`[Header Rewrite]` 为请求与响应头部改写行，
见[头部重写](header-rewrite.md#header-rewrite)。

## <span class="concord-new-title">正文重写</span> {#body-rewrite}

`[Body Rewrite]` 为请求与响应正文改写行，
见[正文重写](body-rewrite.md#body-rewrite)。

## <span class="concord-new-title">本地文件映射</span> {#map-local}

`[Map Local]` 为 URL 命中时返回固定数据的行，
见[本地文件映射](map-local.md#map-local)。

## <span class="concord-new-title">HTTPS 解密</span> {#mitm}

- `hostname`
- `hostname-disabled`
- `h2`
- `skip-server-cert-verify`
- `client-source-address`

见[HTTPS 解密](mitm.md#mitm)。

## <span class="concord-new-title">脚本</span> {#script}

- `http-request`
- `http-response`
- `cron`
- `event`
- `generic`
- `rule`
- `dns`

见[脚本](script.md#script)。
