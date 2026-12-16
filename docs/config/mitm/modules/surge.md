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
  （[`#!arguments`](#arguments)）。
- `[General]` 的列表以 `%APPEND%` 接在配置对应列表之后。
- `[Rule]` 的规则排在配置自身规则之前。
- `[MITM]` 要求解密 `api.example.com`；脚本文件从 URL 在后台抓取。

段包括 `[General]`、`[Host]`、`[Rule]`、`[IP Rewrite]`、
`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`、
`[MITM]`、`[Script]`、`[Ruleset <名称>]`。
同段的其他格式别名键与本段键同样生效
（[Loon 插件](loon.md)、[Quantumult X 片段](quantumult-x.md)）。
`[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 是 Loon 的段，
`[rewrite_local]` 等是 Quantumult X 的段；这些段的内容同样生效。
展示键、需求表达式与各段的最终位置顺序：[模块总览](index.md)。

## `#!arguments` {#arguments}

`#!arguments` 声明参数；各行以 `{{{名}}}` 引用参数。

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

写法是 `#!arguments=名:缺省值,…`，逗号分隔：

| 写法 | 说明 |
|---|---|
| `名` | 缺省内容为空串 |
| `名:缺省值` | 文本参数；缺省内容为第一个冒号之后的部分 |
| `名:true`、`名:false` | 开关参数 |
| `名:"a, b"` | 缺省内容可含逗号，最终内容不含外层引号 |

各行中 `{{{名}}}` 的最终内容为配置 `arguments` 中给出的值；
未给出时为缺省值。未声明的占位符最终仍为 `{{{名}}}` 原文。
引用行可位于声明之前；多行 `#!arguments` 声明的参数合在一起生效。

## `[General]` {#general}

这一段包含 DNS 服务器、代理绕过、TUN 路由等网络设置键。
省略的键对应的配置列表保持不变。

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

键如下，值都是逗号分隔的列表：

| 键（值类型） | 说明 |
|---|---|
| `force-http-engine-hosts`（主机列表） | 命中的明文 HTTP 过 HTTP 引擎，TLS 不解密 |
| `dns-server`（DNS 服务器列表） | 明文 DNS 服务器 |
| `encrypted-dns-server`（DNS 服务器列表） | 加密 DNS 服务器 |
| `skip-proxy`（域名列表） | 代理绕过列表 |
| `tun-excluded-routes`（CIDR 列表） | 不进 TUN 的路由 |
| `tun-included-routes`（CIDR 列表） | 进 TUN 的路由 |
| `always-real-ip`（域名列表） | fake-ip 过滤列表，命中的域名返回真实 IP |

值首的标记与模块列表在配置对应列表中的位置：

| 标记 | 位置 |
|---|---|
| `%INSERT%` | 排在配置对应列表之前 |
| `%APPEND%` | 排在配置对应列表之后 |
| 不带标记 | 替换配置对应列表 |

`force-http-engine-hosts` 与 `tun-included-routes` 不分标记，
条目一律排在配置对应列表之后。
其余键同键多行时，后行的 `%INSERT%` 条目排在先行条目之前；
后行不带标记时，最终列表为后行条目。

`force-http-engine-hosts` 的主机语法同 `[MITM]` 的 `hostname`。
`tun-excluded-routes` 与 `tun-included-routes` 为 CIDR 或单个 IP。

`dns-server` 与 `encrypted-dns-server` 的每一项写法：

| 写法 | 说明 |
|---|---|
| `223.5.5.5`、`223.5.5.5:5353` | IP，可带端口 |
| `[fd7a::1]`、`[fd7a::1]:5353` | IPv6 用方括号，可带端口 |
| `system`、`syslib` | 系统 DNS |
| `udp://…`、`tcp://…`、`tls://…`、`https://…`、`http://…`、`quic://…`、`system://…`、`dhcp://…`、`rcode://…` | 对应方案的 URL |

两个键的落点：

- 两个都给时，最终 `dns.nameserver` 为 `encrypted-dns-server` 的服务器，
  `dns.default-nameserver` 中来自 `dns-server` 的项为明文 IP 与 `system`。
- 只给其一时，最终 `dns.nameserver` 为该键的服务器。

## `[Host]` {#host}

每行形式为 `域名 = 目标`，域名可带 `*` 通配。

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

目标写法：

| 目标写法 | 说明 |
|---|---|
| `1.2.3.4`、`1.2.3.4, 5.6.7.8` | IP，可多个，逗号分隔 |
| `alias.example.com` | 别名域名，可与 IP 混合 |
| `server:<DNS 服务器>` | 该域名的 `nameserver-policy`，服务器写法同 `[General]` |
| `script:<脚本名>` | 由该 `dns` 脚本解析 |

同域名最终条目为后行条目；与配置同域名时，最终条目为模块条目。

## `[Rule]` {#rule}

每行形式为 `类型,载荷,策略[,选项…]`，排在配置自身规则之前。

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

行尾空格后的 `//`、`#`、`;` 为注释。
双引号括起的载荷可含逗号。类型与选项不区分大小写。

类型为 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、
`DOMAIN-REGEX`、`IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR`、
`DEST-PORT`、`DST-PORT`、`SRC-PORT`、`IN-PORT`、`PROCESS-NAME`、
`PROCESS-PATH`、`GEOIP`、`IP-ASN`、`GEOSITE`、`NETWORK`、`PROTOCOL`、
`URL-REGEX`、`USER-AGENT`、`SCRIPT`、`RULE-SET`、`DOMAIN-SET`、
`AND`、`OR`、`NOT`。

载荷随类型而定：

- `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、
  `DOMAIN-REGEX` 的载荷依次为域名、后缀、关键词、通配模式或正则。
- `IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR` 的载荷为地址或
  CIDR，前缀长度可省。
- `PROCESS-NAME`、`PROCESS-PATH` 的载荷为进程名或路径；`GEOIP`、
  `IP-ASN`、`GEOSITE` 的载荷为国家代码、ASN 号或 geosite 名。
- `NETWORK`、`PROTOCOL` 的载荷为 `TCP` 或 `UDP`；`URL-REGEX`、
  `USER-AGENT` 的载荷为 URL 正则或 User-Agent 模式。
- `SCRIPT` 载荷为 `rule` 脚本名；规则集与逻辑类载荷如下。

端口形式为单值（`443`）、范围（`80-90`）、多值（`80/443`），
或比较（`>=8000`、`>8000`、`<=8000`、`<8000`，`=>`、`=<` 同义）。

逻辑规则把子规则括起来：
`AND,((类型,载荷),(类型,载荷)),策略`，`NOT` 只取一个子规则。
逻辑规则内 `PROTOCOL,QUIC` 与 `PROTOCOL,UDP` 命中相同流量。

策略：

| 策略 | 说明 |
|---|---|
| `DIRECT` | 直连 |
| `REJECT`、`REJECT-NO-DROP` | 拒绝 |
| `REJECT-DROP` | 拒绝，静默丢弃 |
| `REJECT-TINYGIF`、`REJECT-IMG` | 拒绝；MITM 的 HTTP 请求以极小 GIF 应答 |
| `REJECT-DICT`、`REJECT-ARRAY` | 拒绝；MITM 的 HTTP 请求以 `{}`、`[]` 应答 |
| `REJECT-200`、`REJECT-VIDEO` | 拒绝；MITM 的 HTTP 请求以 200 空响应应答 |
| 其他名字 | 最终出站为 `module-policy` 中对应的配置出站；无对应项时为同名出站 |

无策略时最终策略为 `DIRECT`，选项可直接跟在载荷之后。

选项位于策略之后：

| 选项 | 说明 |
|---|---|
| `no-resolve` | 命中时不触发 DNS 解析 |
| `extended-matching` | 域名同时匹配 SNI 与 Host 头 |
| `requires-resolve` | 脚本可读解析出的地址 |
| `update-interval=<秒>` | URL 规则集的更新间隔 |

`no-resolve` 适用于 `IP-CIDR`、`IP-CIDR6`、`GEOIP`、`IP-ASN`
与规则集；`requires-resolve` 适用于 `SCRIPT` 规则；
`update-interval=<秒>` 适用于 URL 规则集。

`RULE-SET` 的载荷写法如下；`DOMAIN-SET` 的文件是一行一域名：

| 载荷写法 | 说明 |
|---|---|
| URL | 远程规则集 |
| `LAN`、`SYSTEM` | 内建集 |
| `[Ruleset <名称>]` 的名称 | 本模块声明的内联集 |
| 相对路径 | `attachments` 给出的文件 |

URL 规则集可带 `update-interval=<秒>` 选项：
负数时不更新；省略时更新间隔为宿主缺省。
行首写 URL 时，该行同样为规则集规则，策略跟在 URL 之后。

## `[Ruleset <名称>]` {#ruleset}

每行一条无策略规则，类型同 `[Rule]`。

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

引用形式是 `RULE-SET,<名称>,<策略>`，集内规则的 `no-resolve` 仍生效。
同名段在多个模块中出现时，最终为一个集，包含各模块的行。

## `[IP Rewrite]` {#ip-rewrite}

每行形式为 `地址[/前缀] = 动作`，前缀长度可省。

```text
[IP Rewrite]
10.0.0.0/8 = reject
```

| 动作 | 说明 |
|---|---|
| `reject` | 拒绝 |
| `drop` | 静默丢弃 |

## `[URL Rewrite]` {#url-rewrite}

语法同[重写行](../rewrite.md#url-rewrite)的 `url-rewrite`。

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

## `[Header Rewrite]` {#header-rewrite}

语法同[重写行](../rewrite.md#header-rewrite)的 `header-rewrite`。

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

语法同[重写行](../rewrite.md#body-rewrite)的 `body-rewrite`。

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

语法同[重写行](../rewrite.md#map-local)的 `map-local`。

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

数据为文件时，文件内容来自 URL（后台抓取），
或相对路径在 `attachments` 中对应的文件。

## `[MITM]` {#mitm}

`hostname` 为要求解密的 HTTPS 主机。省略的键对应的配置设置保持不变。

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

键如下：

| 键（值类型） | 说明 |
|---|---|
| `hostname`（主机列表） | 本模块要求解密的主机 |
| `hostname-disabled`（主机列表） | 这些条目不在最终 `hostname` 中 |
| `h2`（`true`） | 对客户端提供 HTTP/2 |
| `skip-server-cert-verify`（`true`） | 不校验本模块 `hostname` 命中的上游服务器证书 |
| `client-source-address`（地址/CIDR 列表） | 只为这些来源的客户端解密 |

`hostname` 的主机语法同配置的 `hostname`（[MITM](../index.md)）。
标记与 `hostname` 在最终列表中的位置：

| 标记 | 位置 |
|---|---|
| `%INSERT%` | 配置 `hostname` 之后、其他模块的追加行之前 |
| `%APPEND%` 或不带标记 | 配置 `hostname` 与全部 `%INSERT%` 行之后 |

`hostname-disabled` 与 `client-source-address` 不分标记，
一律跟在配置对应列表之后。

`h2` 与 `skip-server-cert-verify` 的值为 `true`（不区分大小写）。
`skip-server-cert-verify` 适用的主机为本模块 `hostname` 中
排除条目与 `*` 条目之外的条目命中的主机。

## `[Script]` {#script}

语法同[脚本](../script.md)。

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

类型：

| 类型 | 说明 |
|---|---|
| `http-request`、`http-response` | 请求发出前、响应返回后，`pattern` 命中时运行 |
| `cron` | 按 `cronexp` 定时运行 |
| `event` | 事件发生时运行 |
| `generic` | 由宿主手动运行 |
| `rule` | 被 `SCRIPT` 规则引用时回答是否命中 |
| `dns` | 被 `[Host]` 的 `script:` 引用时回答解析结果 |

`event` 的值为 `network-changed`、`engine-started`、`profile-reloaded`。
`enable=false`、`enabled=false` 时脚本不运行。

`script-path` 为 URL 时脚本文件在后台抓取；
为相对路径时，脚本文件为 `attachments` 中对应的文件。
