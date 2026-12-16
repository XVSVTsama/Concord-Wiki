---
description: "Concord MITM Quantumult X 片段：段与裸行、MITM 键、过滤规则、重写与任务行形。"
---

# <span class="concord-new-title">Quantumult X 片段</span> <span class="concord-new-badge">✦ Concord 新增</span> {#quantumult-x}

Quantumult X 片段逐行读。每行按行形识别为 MITM 键、过滤规则、
重写或任务四种之一，不按所在段名分工。

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

## 段与裸行 {#sections}

段名不分大小写。

| 段 | 读法 | 说明 |
|---|---|---|
| `[rewrite_local]`、`[filter_local]`、`[task_local]` | 逐行按行形识别 | 三段不分工：过滤规则可写在 `[rewrite_local]`，余同。段内 MITM 键行不生效 |
| 第一个段之前的裸行 | 逐行按行形识别 | 四种行形都认，MITM 键只认下表六个。第一个段之后的段外行不读 |
| `[mitm]` | 逐行 `键 = 值` | 同 Surge 的 `[MITM]`，键见下节 |
| `[rewrite_remote]`、`[filter_remote]`、`[server_remote]` | 不读 | 远程文件由宿主处理，行不生效 |
| `[server_local]`、`[policy]` | 不读 | 节点与策略不由片段改 |
| `[http_backend]` | 不读 | 不生效 |

其他段的读法同 [Surge 模块](surge.md)；未列出的段不生效。
段内识别不了的行不生效，其余行照常读。

## MITM 键 {#mitm-keys}

裸行只认六个键；`[mitm]` 段内另读几个键，见后表。
键名不分大小写。

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `hostname` | 逗号分隔的主机列表 | 空 | 要解密的主机。裸行与 `[mitm]` 段内都读 |
| `skip_validating_cert` | `true` / 其他 | 不免校验 | 写 `true` 时只免校验本片段 `hostname` 命中的主机；`*` 条目不计入。非 `true` 不生效 |
| `skip_src_ip` | 逗号分隔的 IP 列表 | 空 | 每项按排除的 `client-source-address` 读：这些来源的客户端不解密 |
| `skip_dst_ip` | — | — | 不生效 |
| `p12` | — | — | CA 由宿主管理，不读 |
| `passphrase` | — | — | CA 由宿主管理，不读 |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

只在 `[mitm]` 段内读的键，写成裸行不生效：

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `hostname-disabled` | 逗号分隔的主机列表 | 空 | 从合并后的 `hostname` 中取出的条目 |
| `h2` | `true` / 其他 | 关 | 写 `true` 时对客户端提供 HTTP/2 |
| `skip-server-cert-verify` | `true` / 其他 | 不免校验 | 与 `skip_validating_cert` 同效 |
| `client-source-address` | 逗号分隔的来源列表 | 空（全部） | 只为这些来源的客户端解密；`-` 前缀为排除 |
| `ca-p12`、`ca-passphrase`、`ca-keystore-name`、`keystore` | — | — | CA 由宿主管理，不读 |

`[mitm]` 段内未列出的键不生效。

## 过滤规则 {#filter}

一行一条：`<类型>,<载荷>,<策略>[,选项…]`。类型不分大小写，
策略必填。

| 类型 | 对应 Surge 类型 | 载荷 |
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
| `final` | — | 不生效：模块规则排在配置规则之前，兜底由配置自己的规则承担 |

策略 `proxy` 按 `PROXY` 读，其余策略与选项同 Surge 的 `[Rule]`
（如 `reject`、`direct`、经 `module-policy` 映射的名字）。

以下选项选接口，Concord 的规则不读，写了直接丢弃、规则照常生效：
`force-cellular`、`multi-interface`、`multi-interface-balance`、
`via-interface`（带 `=<值>` 的写法同样丢弃）。

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

## 重写 {#rewrite}

两种行形：

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

`url-and-header` 额外要求请求头匹配第二个正则；
请求头正则可含空格，URL 正则不含空格。类型不分大小写。

| 类型 | 参数 | 说明 |
|---|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 无 | 直接拒绝应答，五种应答形态不同。带参数整行不生效 |
| `302`、`307` | 一个目标 | 重定向到目标。目标不含空格；缺目标或多写整行不生效 |
| `request-header`、`response-header` | `<正则> <类型> <替换>` | 对请求头 / 响应头文本做正则替换 |
| `request-body`、`response-body` | `<正则> <类型> <替换>` | 对请求体 / 响应体做正则替换 |
| `jsonjq-request-body`、`jsonjq-response-body` | jq 表达式 | 对请求体 / 响应体跑 jq；表达式必填，可加引号 |
| `echo-response` | `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>` | 以该文件为正文直接应答，状态码 200 |

`request-header` 等四类的参数里类型要再写一次，夹在正则与替换之间；
两值都可含空格。`echo-response` 同理：类型再写一次，
夹在应答头与文件之间；应答头第一段是 Content-Type，
其后每段以字面的 `\r\n` 分隔，写 `<名>: <值>`。

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

### 脚本重写 {#rewrite-script}

参数是脚本路径，只取首个字段，其后写什么都忽略。
脚本名取路径的文件名部分。

| 类型 | 阶段 | 等完整正文 |
|---|---|---|
| `script-request-header` | 请求 | 否 |
| `script-request-body` | 请求 | 是 |
| `script-response-header` | 响应 | 否 |
| `script-response-body` | 响应 | 是 |
| `script-echo-response` | 请求 | 否 |
| `script-analyze-echo-response` | 请求 | 是 |

`echo` 两类按请求脚本读，由脚本生成应答。

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

未列出的重写类型整行不生效。

## 任务 {#task}

三种行形：

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

| 行形 | 说明 |
|---|---|
| cron | cron 表达式五或六段，脚本须含 `.js` 或 `://` 才按任务识别；字段只由字母、数字与 `*?/,-#` 组成 |
| `event-network` | 网络变化时运行 |
| `event-interaction` | 手动运行 |
| 其他 `event-…` | 不生效 |

脚本后的参数以逗号分隔，逐个 `名=值`：

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `tag` | 名字 | 脚本文件名 | 任务显示名 |
| `enabled` | `false` / 其他 | 启用 | 写 `enabled=false` 整行不生效 |
| `require-devices` | 任意 | — | 出现即整行不生效 |
| `img-url` | URL | — | 忽略 |
| 未列出的参数 | — | — | 忽略 |

任务超时按 60 秒。

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, img-url=https://cdn.test/daily.png
event-network https://cdn.test/on-network.js, tag=Network
```
