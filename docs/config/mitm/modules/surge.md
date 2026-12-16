---
description: "Concord MITM Surge 模块（.sgmodule）：段、键与规则语法说明。"
---

# <span class="concord-new-title">Surge 模块（.sgmodule）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#surge}

Surge 模块是段式文本：`#!` 行声明名称、参数等，`[段名]` 之下逐行写规则、
重写与脚本。读以下段：`[General]`、`[Host]`、`[Rule]`、`[IP Rewrite]`、
`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`、
`[MITM]`、`[Script]`、`[Ruleset <名称>]`。

同段的其他格式别名键也按段读，不限识别结果，见
[Loon 插件](loon.md)与 [Quantumult X 片段](quantumult-x.md)。
展示键、需求表达式与合并顺序见[模块总览](index.md)。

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

## `#!arguments` {#arguments}

声明模块参数：`#!arguments=名:缺省值,…`，逗号分隔。

| 写法 | 说明 |
|---|---|
| `名` | 无缺省值，缺省为空串 |
| `名:缺省值` | 文本参数；缺省值取第一个冒号之后的部分 |
| `名:true`、`名:false` | 开关参数 |
| `名:"a, b"` | 缺省值带引号时可含逗号，引号去掉 |

行中的 `{{{名}}}` 在读行前替换为配置 `arguments` 给的值，
没给时用缺省值。未声明的占位符原样保留。
行可以写在声明之前；多行 `#!arguments` 累加。

## `[General]` {#general}

网络类设置。只读下表七个键，其余键不生效。
值是逗号分隔的列表；不写该键时配置对应列表不变。

| 名称 | 类型/取值 | 默认 | 说明 |
|---|---|---|---|
| `force-http-engine-hosts` | 主机列表 | 不写不变 | 命中的明文 HTTP 过 HTTP 引擎，TLS 不解密 |
| `dns-server` | DNS 服务器列表 | 不写不变 | 明文 DNS 服务器 |
| `encrypted-dns-server` | DNS 服务器列表 | 不写不变 | 加密 DNS 服务器 |
| `skip-proxy` | 域名列表 | 不写不变 | 代理绕过列表 |
| `tun-excluded-routes` | CIDR 列表 | 不写不变 | 不进 TUN 的路由 |
| `tun-included-routes` | CIDR 列表 | 不写不变 | 进 TUN 的路由 |
| `always-real-ip` | 域名列表 | 不写不变 | fake-ip 过滤列表，命中的域名返回真实 IP |

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

### 列表标记

值首的标记决定模块列表与配置对应列表的关系：

| 标记 | 位置 |
|---|---|
| `%INSERT%` | 排在配置对应列表之前 |
| `%APPEND%` | 排在配置对应列表之后 |
| 不带标记 | 替换配置对应列表 |

两个例外：`force-http-engine-hosts` 与 `tun-included-routes`
不分标记，一律追加。其余键同键写多行时按行序合并，
后行的 `%INSERT%` 排在先行之前，后行不带标记时替换先前全部。

`force-http-engine-hosts` 的主机语法同 `[MITM]` 的 `hostname`。
`tun-excluded-routes` 与 `tun-included-routes` 写 CIDR，
或单个 IP（按 `/32`、`/128` 读）；一项读不懂则整行不生效。

### DNS 服务器写法

`dns-server` 与 `encrypted-dns-server` 的每一项写成：

| 写法 | 说明 |
|---|---|
| `223.5.5.5`、`223.5.5.5:5353` | IP，可带端口 |
| `[fd7a::1]`、`[fd7a::1]:5353` | IPv6 用方括号，可带端口 |
| `system`、`syslib` | 系统 DNS |
| `udp://…`、`tcp://…`、`tls://…`、`https://…`、`http://…`、`quic://…`、`system://…`、`dhcp://…`、`rcode://…` | 对应方案的 URL |

一项读不懂则整行不生效。两个键的落点：

- 同时给出时，`encrypted-dns-server` 成为 `dns.nameserver`，
  `dns-server` 成为 `dns.default-nameserver`；
  此时 `dns-server` 中不是明文 IP 或 `system` 的项不计入；
- 只给其一时，该键成为 `dns.nameserver`。

## `[Host]` {#host}

域名映射，每行 `域名 = 目标`。域名可带 `*` 通配。

| 目标写法 | 说明 |
|---|---|
| `1.2.3.4`、`1.2.3.4, 5.6.7.8` | IP，可多个，逗号分隔 |
| `alias.example.com` | 别名域名，可与 IP 混写 |
| `server:<DNS 服务器>` | 该域名的 `nameserver-policy`，服务器写法同 `[General]` |
| `script:<脚本名>` | 由该 `dns` 脚本解析 |

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

同域名后行覆盖前行，模块条目覆盖配置的同域名条目。
目标读不懂时该行不生效。

## `[Rule]` {#rule}

分流规则，每行 `类型,载荷,策略[,选项…]`，排在配置自身规则之前。

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

行尾空格后的 `//`、`#`、`;` 注释忽略。
双引号括起的载荷可含逗号。类型与选项不区分大小写。

### 类型

| 类别 | 类型 | 载荷 |
|---|---|---|
| 域名 | `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、`DOMAIN-REGEX` | 域名、后缀、关键词、通配模式或正则 |
| IP | `IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR` | 地址或 CIDR，可省前缀长度 |
| 端口 | `DEST-PORT`、`DST-PORT`、`SRC-PORT`、`IN-PORT` | 见下 |
| 进程 | `PROCESS-NAME`、`PROCESS-PATH` | 进程名或路径 |
| 地理 | `GEOIP`、`IP-ASN`、`GEOSITE` | 国家代码、ASN 号、geosite 名 |
| 网络 | `NETWORK`、`PROTOCOL` | `TCP` 或 `UDP` |
| HTTP | `URL-REGEX`、`USER-AGENT` | URL 正则、User-Agent 模式 |
| 脚本 | `SCRIPT` | `rule` 脚本名 |
| 规则集 | `RULE-SET`、`DOMAIN-SET` | 见「规则集载荷」 |
| 逻辑 | `AND`、`OR`、`NOT` | 见下 |

端口写单值（`443`）、范围（`80-90`）、多值（`80/443`），
或比较（`>=8000`、`>8000`、`<=8000`、`<8000`，`=>`、`=<` 同义）。

逻辑规则把子规则括起来：`AND,((类型,载荷),(类型,载荷)),策略`，
`NOT` 只取一个子规则。`PROTOCOL` 的 `QUIC` 只在逻辑规则内读，按 UDP；
写在顶层不生效。

### 策略

| 策略 | 说明 |
|---|---|
| `DIRECT` | 直连 |
| `REJECT`、`REJECT-NO-DROP` | 拒绝 |
| `REJECT-DROP` | 拒绝，静默丢弃 |
| `REJECT-TINYGIF`、`REJECT-IMG` | 拒绝；MITM 的 HTTP 请求以极小 GIF 应答 |
| `REJECT-DICT`、`REJECT-ARRAY` | 拒绝；MITM 的 HTTP 请求以 `{}`、`[]` 应答 |
| `REJECT-200`、`REJECT-VIDEO` | 拒绝；MITM 的 HTTP 请求以 200 空响应应答 |
| 其他名字 | 经 `module-policy` 映射到配置出站，未映射时按同名出站取 |

不写策略时按 `DIRECT` 读，选项可以直接跟在载荷之后。
找不到出站的规则被略去。

### 选项

| 选项 | 说明 |
|---|---|
| `no-resolve` | IP 类规则不触发 DNS 解析；只对 `IP-CIDR`、`IP-CIDR6`、`GEOIP`、`IP-ASN` 与规则集有效 |
| `extended-matching` | 域名同时匹配 SNI 与 Host 头 |
| `pre-matching` | 接受，无效果 |
| `requires-resolve` | 只对 `SCRIPT` 规则，脚本可读解析出的地址 |
| `update-interval=<秒>` | 只对 URL 规则集，见下 |

其余选项忽略。

### 规则集载荷

`RULE-SET` 的载荷是一个规则集，`DOMAIN-SET` 同理但文件为一行一域名：

| 载荷写法 | 说明 |
|---|---|
| URL | 远程规则集。可带 `update-interval=<秒>` 选项，负数按 0 即不更新；不写时取宿主缺省 |
| `LAN`、`SYSTEM` | 内建集 |
| `[Ruleset <名称>]` 的名称 | 本模块声明的内联集，按原文匹配 |
| 相对路径 | `attachments` 给出的文件 |

都不是时该行不生效。行首直接写 URL 也按规则集读，策略跟在其后。
模块的规则集成为规则提供者。

### 不生效的类型

- `FINAL`、`MATCH`：模块规则排在配置规则之前，兜底由配置决定；
- `CELLULAR-RADIO`、`CELLULAR-CARRIER`、`SUBNET`、`DEVICE-NAME`、
  `MAC-ADDRESS`、`HOSTNAME-TYPE`：依赖设备自身信息；
- 未列出的类型。

## `[Ruleset <名称>]` {#ruleset}

内联规则集。每行一条无策略规则，类型同 `[Rule]`，
在 `[Rule]` 中以 `RULE-SET,<名称>,<策略>` 引用。

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

`no-resolve` 保留。段内的 `RULE-SET`、`DOMAIN-SET` 不生效，
`FINAL`、`MATCH` 与设备类类型同样不生效。
同名段在多个模块中出现时，行合并为一个集。

## `[IP Rewrite]` {#ip-rewrite}

按目标地址拒绝，每行 `地址[/前缀] = 动作`：

| 动作 | 说明 |
|---|---|
| `reject` | 拒绝 |
| `drop` | 静默丢弃 |

`reflect` 与其他动作不生效。地址可省前缀长度。

## `[URL Rewrite]` {#url-rewrite}

URL 重写行，语法同[重写行](../rewrite.md#url-rewrite)的 `url-rewrite`。

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

替换中含 `{{{GATEWAY_ADDRESS}}}` 的行不生效。

## `[Header Rewrite]` {#header-rewrite}

请求头/响应头重写行，语法同[重写行](../rewrite.md#header-rewrite)的
`header-rewrite`。

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

请求体/响应体重写行，语法同[重写行](../rewrite.md#body-rewrite)的
`body-rewrite`。

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

以本地数据直接应答，语法同[重写行](../rewrite.md#map-local)的 `map-local`。

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

数据为文件时，写 URL 在后台抓取，
写相对路径时经 `attachments` 映射；没有映射的行不生效。

## `[MITM]` {#mitm}

HTTPS 解密设置。只读下表五个键，其余键不生效。

| 名称 | 类型/取值 | 默认 | 说明 |
|---|---|---|---|
| `hostname` | 主机列表 | 不写不变 | 本模块要求解密的主机 |
| `hostname-disabled` | 主机列表 | 不写不变 | 从合并后的 `hostname` 中取出的条目 |
| `h2` | `true` | 不改变现状 | 对客户端提供 HTTP/2 |
| `skip-server-cert-verify` | `true` | 不改变现状 | 不校验本模块 `hostname` 命中的上游服务器证书 |
| `client-source-address` | 地址/CIDR 列表 | 不写不变 | 只为这些来源的客户端解密 |

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

`hostname` 的主机语法同配置的 `hostname`，见
[MITM](../index.md)。位置按标记分：

| 标记 | 位置 |
|---|---|
| `%INSERT%` | 配置 `hostname` 之后、其他模块的追加行之前 |
| `%APPEND%` 或不带标记 | 配置 `hostname` 与全部 `%INSERT%` 行之后 |

`hostname-disabled` 与 `client-source-address` 的标记不分位置，
一律跟在配置对应列表之后。`client-source-address` 写空值时该行不计。

`h2` 与 `skip-server-cert-verify` 只认 `true`（不区分大小写），
其他值不改变现状，也不会关掉配置或先前模块已开启的状态。
`skip-server-cert-verify` 只免校验本模块 `hostname` 命中的主机：
排除条目不计，`*` 条目不计入，其余条目照常免校验。

CA 由宿主管理，以下键不读：`ca-p12`、`ca-passphrase`、
`ca-keystore-name`、`keystore`、`p12`、`passphrase`。

## `[Script]` {#script}

脚本行，语法同[脚本](../script.md)。

| 类型 | 说明 |
|---|---|
| `http-request`、`http-response` | 请求发出前、响应返回后，`pattern` 命中时运行 |
| `cron` | 按 `cronexp` 定时运行 |
| `event` | 事件发生时，见下 |
| `generic` | 由宿主手动运行 |
| `rule` | 被 `SCRIPT` 规则引用时回答是否命中 |
| `dns` | 被 `[Host]` 的 `script:` 引用时回答解析结果 |

`event` 只认 `network-changed`、`engine-started`、`profile-reloaded`，
其他事件不生效。`enable=false` 或 `enabled=false` 的行不生效。

`script-path` 写 URL 时在后台抓取，写相对路径时经 `attachments` 映射；
没有映射的行不生效。

## 不读的段 {#not-read}

| 段 | 说明 |
|---|---|
| `[Proxy]`、`[Proxy Group]`、`[proxy-groups]`、`[proxies]` | 模块不能改代理与代理组 |
| `[Panel]`、`[Ponte]`、`[DHCP]`、`[SSID Setting]`、`[MTProto]`、`[Snell Server]`、`[Replica]`、`[Tiles]`、`[Keystore]`、`[WireGuard]`、`[WireGuard <名称>]`、`[Tailscale <名称>]` | 应用专属功能 |
| 未列出的段 | 不生效 |

`[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 是 Loon 的段，
`[rewrite_local]` 等是 Quantumult X 的段；它们按段读，
并使文件被识别为对应格式，见各格式页。
