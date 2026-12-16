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

## 段与裸行 {#sections}

段名不分大小写。

| 位置 | 行的作用 |
|---|---|
| `[rewrite_local]`、`[filter_local]`、`[task_local]` | 各行按其行形产生对应作用 |
| 第一个段之前的裸行 | 四种行形各自产生对应作用 |
| `[mitm]` | `键 = 值` 形式的 MITM 键产生对应作用 |

- 三个 `_local` 段内，过滤规则行位于 `[rewrite_local]` 时仍
  产生过滤作用，其余行形同理；MITM 键行位于裸行或 `[mitm]` 段。
- 第一个段之前的裸行中，四种行形各自产生对应作用；
  其中的 MITM 键见下节。
- `[mitm]` 的作用同 Surge 的 `[MITM]`，键见下节。

其他段的作用同 [Surge 模块](surge.md)。

## MITM 键 {#mitm-keys}

键名不分大小写。裸行 MITM 键如下；`hostname` 在 `[mitm]` 段内同样生效：

| 键 | 取值 | 默认 |
|---|---|---|
| `hostname` | 逗号分隔的主机列表 | 空 |
| `skip_validating_cert` | `true` / 其他 | 不免校验 |
| `skip_src_ip` | 逗号分隔的 IP 列表 | 空 |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

- `hostname` 是要解密的主机。
- `skip_validating_cert` 写 `true` 时，只免校验本片段 `hostname`
  命中的主机，`*` 条目不计入；写其他值时不免校验。
- `skip_src_ip` 所列来源的客户端不解密。

以下键位于 `[mitm]` 段内：

| 键 | 取值 | 默认 |
|---|---|---|
| `hostname-disabled` | 逗号分隔的主机列表 | 空 |
| `h2` | `true` / 其他 | 关 |
| `skip-server-cert-verify` | `true` / 其他 | 不免校验 |
| `client-source-address` | 逗号分隔的来源列表 | 空（全部） |

- 合并后的 `hostname` 不包含 `hostname-disabled` 的条目。
- `h2` 写 `true` 时对客户端提供 HTTP/2。
- `skip-server-cert-verify` 与 `skip_validating_cert` 同效。
- `client-source-address` 只为这些来源的客户端解密，
  `-` 前缀为排除。

## 过滤规则 {#filter}

过滤规则按域名、IP 等条件决定连接走哪条策略。一行一条：

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

完整形式是 `<类型>,<载荷>,<策略>[,选项…]`。
类型不分大小写，策略必填。

| 类型 | 匹配同 Surge | 载荷 |
|---|---|---|
| `host` | `DOMAIN` | 域名 |
| `host-suffix` | `DOMAIN-SUFFIX` | 域名后缀 |
| `host-keyword` | `DOMAIN-KEYWORD` | 域名关键词 |
| `host-wildcard` | `DOMAIN-WILDCARD` | 带 `*` 的域名 |
| `ip-cidr` | `IP-CIDR` | IPv4 CIDR |
| `ip6-cidr` | `IP-CIDR6` | IPv6 CIDR |
| `geoip` | `GEOIP` | 国家代码 |
| `ip-asn` | `IP-ASN` | ASN |
| `user-agent` | `USER-AGENT` | User-Agent 匹配串 |

- 模块规则排在配置规则之前。
- 策略 `proxy` 的作用同 `PROXY`，其余策略与选项同 Surge 的
  `[Rule]`（如 `reject`、`direct`、经 `module-policy` 映射的名字）。

## 重写 {#rewrite}

重写改 URL 命中的请求或响应。两种行形：

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

`url-and-header` 额外要求请求头匹配第二个正则；
请求头正则可含空格，URL 正则不含空格。类型不分大小写。

下面几行依次是拒绝、重定向、改响应体、用 jq 改响应体，
以及直接用本地文件应答：

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

| 类型 | 参数 |
|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 无 |
| `302`、`307` | 一个目标 |
| `request-header`、`response-header` | `<正则> <类型> <替换>` |
| `request-body`、`response-body` | `<正则> <类型> <替换>` |
| `jsonjq-request-body`、`jsonjq-response-body` | jq 表达式 |
| `echo-response` | `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>` |

- 五种 `reject` 类直接拒绝应答，五种应答形态不同。
- `302`、`307` 重定向到目标，目标不含空格。
- `request-header`、`response-header` 对请求头 / 响应头文本
  做正则替换；`request-body`、`response-body` 对请求体 /
  响应体做正则替换。
- `jsonjq-request-body`、`jsonjq-response-body` 对请求体 /
  响应体跑 jq；表达式必填，可加引号。
- `echo-response` 以该文件为正文直接应答，状态码 200。

`request-header` 等四类的行形中，类型在正则与替换之间重复
出现；正则与替换都可含空格。`echo-response` 的行形中，类型在
应答头与文件之间重复出现；应答头第一段是 Content-Type，其后
每段以字面的 `\r\n` 分隔，写 `<名>: <值>`。

### 脚本重写 {#rewrite-script}

参数的首个字段是脚本路径，脚本名是路径的文件名部分。

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

| 类型 | 阶段 | 等完整正文 |
|---|---|---|
| `script-request-header` | 请求 | 否 |
| `script-request-body` | 请求 | 是 |
| `script-response-header` | 响应 | 否 |
| `script-response-body` | 响应 | 是 |
| `script-echo-response` | 请求 | 否 |
| `script-analyze-echo-response` | 请求 | 是 |

`echo` 两类在请求阶段运行，由脚本生成应答。

## 任务 {#task}

任务让脚本定时运行，或在网络变化时、手动触发时运行。三种行形：

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

| 行形 | 何时运行 |
|---|---|
| cron | 按 cron 表达式定时 |
| `event-network` | 网络变化时 |
| `event-interaction` | 手动运行 |

cron 任务行的表达式为五或六段，字段只由字母、数字与
`*?/,-#` 组成；脚本含 `.js` 或 `://`。

脚本后的参数以逗号分隔，逐个 `名=值`：

| 参数 | 取值 | 默认 |
|---|---|---|
| `tag` | 名字 | 脚本文件名 |
| `enabled` | `false` / 其他 | 启用 |

- `tag` 是任务显示名。
- `enabled` 取 `false` 时任务处于禁用状态，其他值对应启用状态。

任务的运行超时为 60 秒。
