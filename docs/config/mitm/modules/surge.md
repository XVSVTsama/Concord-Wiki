---
description: "Concord MITM Surge 模块（.sgmodule）：段、键与规则语法说明。"
---

# <span class="concord-new-title">Surge 模块（.sgmodule）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#surge}

参数由 `#!arguments=名:缺省值,…` 声明，缺省值可省略，
为 `true`/`false` 时是开关，其余是文本。行中的 `{{{名}}}` 在读行前
替换为 `arguments` 给的值或缺省值；未声明的占位符原样保留。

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

读以下段：`[General]`、`[Host]`、`[Rule]`、`[IP Rewrite]`、
`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`、
`[MITM]`、`[Script]`、`[Ruleset <名称>]`。

- ***`[General]`*** 只读 `force-http-engine-hosts`（命中的明文 HTTP
  过 HTTP 引擎，TLS 不解密，主机语法同 `hostname`）、`dns-server`、
  `encrypted-dns-server`、`skip-proxy`、`tun-excluded-routes`、
  `tun-included-routes`、`always-real-ip`，其余键不生效。
  值是逗号分隔的列表。`%INSERT%` 排在配置对应列表之前，
  `%APPEND%` 排在其后，不带标记的替换配置对应列表；
  `force-http-engine-hosts` 与 `tun-included-routes` 不分标记，一律追加。
  DNS 服务器写 IP（可带端口，IPv6 用方括号）、`system`/`syslib`，
  或 `udp`、`tcp`、`tls`、`https`、`http`、`quic`、`system`、`dhcp`、
  `rcode` 方案的 URL；一项读不懂则整行不生效。
  同时给出 `dns-server` 与 `encrypted-dns-server` 时，
  加密的成为 `dns.nameserver`，明文的成为 `dns.default-nameserver`；
  只给其一时成为 `dns.nameserver`。`skip-proxy` 是代理绕过列表，
  `always-real-ip` 是 fake-ip 过滤列表，
  `tun-*-routes` 写 CIDR 或单个 IP（按 /32、/128 读）。
- ***`[Host]`*** 每行 `域名 = 目标`。目标是逗号分隔的 IP 或别名域名，
  或 `server:<DNS 服务器>`（该域名的 `nameserver-policy`），
  或 `script:<脚本名>`（由该 `dns` 脚本解析）。同域名后行覆盖前行。
- ***`[Rule]`*** 每行 `类型,载荷,策略[,选项…]`，行尾空格后的
  `//`、`#`、`;` 注释忽略，双引号括起的载荷可含逗号。
  类型读 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、
  `DOMAIN-REGEX`、`IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR`、
  `DEST-PORT`、`DST-PORT`、`SRC-PORT`、`IN-PORT`、`PROCESS-NAME`、
  `PROCESS-PATH`、`GEOIP`、`IP-ASN`、`GEOSITE`、`NETWORK`（`TCP`/`UDP`）、
  `URL-REGEX`、`USER-AGENT`、`SCRIPT`、`RULE-SET`、`DOMAIN-SET`，
  以及逻辑规则 `AND`/`OR`/`NOT`（`AND,((类型,载荷),(类型,载荷))`，
  `NOT` 只取一个）和 `PROTOCOL`（`TCP`/`UDP`；`QUIC` 只在逻辑规则内读，
  按 UDP）。IP 载荷可省前缀长度。端口写单值、`80-90`、`80/443`，
  或 `>=8000`、`>8000`、`<=8000`、`<8000`。
  策略写 `DIRECT`、`REJECT`、`REJECT-DROP`、`REJECT-NO-DROP`、
  `REJECT-TINYGIF`、`REJECT-IMG`、`REJECT-DICT`、`REJECT-ARRAY`、
  `REJECT-200`、`REJECT-VIDEO`，或经 `module-policy` 映射的名字。
  选项读 `no-resolve`、`extended-matching`（域名同时匹配 SNI 与 Host 头）、
  `pre-matching`（接受，无效果）、`requires-resolve`（只对 `SCRIPT` 规则）；
  其余选项忽略。`FINAL`、`MATCH` 不生效；
  `CELLULAR-RADIO`、`CELLULAR-CARRIER`、`SUBNET`、`DEVICE-NAME`、
  `MAC-ADDRESS`、`HOSTNAME-TYPE` 与未列出的类型不生效。
  `RULE-SET`/`DOMAIN-SET` 的载荷写 URL（可带 `update-interval=<秒>`，
  负数按 0 即不更新；`DOMAIN-SET` 为一行一域名）、内建集 `LAN`/`SYSTEM`、
  `[Ruleset <名称>]` 段名（按原文匹配），
  或 `attachments` 给出的相对路径；都不是则该行不生效。
- ***`[Ruleset <名称>]`*** 每行一条无策略规则，类型同 `[Rule]`，
  `no-resolve` 保留。段内的 `RULE-SET`、`DOMAIN-SET` 不生效。
- ***`[IP Rewrite]`*** 每行 `地址[/前缀] = reject` 或 `= drop`，
  分别按拒绝与静默丢弃读。`reflect` 与其他动作不生效。
- ***`[URL Rewrite]`、`[Header Rewrite]`、`[Body Rewrite]`、`[Map Local]`***
  行语法同[重写行](../rewrite.md)的 `url-rewrite`、`header-rewrite`、`body-rewrite`、`map-local`。
  URL 重写替换中含 `{{{GATEWAY_ADDRESS}}}` 的行不生效。
- ***`[MITM]`*** 只读 `hostname`、`hostname-disabled`、`h2`、
  `skip-server-cert-verify`、`client-source-address`，其余键不生效。
  `hostname` 的 `%INSERT%` 行排在配置 `hostname` 之后、
  其他模块的追加行之前，`%APPEND%` 与不带标记的行跟在配置行之后；
  `hostname-disabled` 与 `client-source-address` 的标记不分位置。
  `h2`、`skip-server-cert-verify` 只认 `true`（不区分大小写），
  其他值不改变现状。`skip-server-cert-verify` 只免校验本模块
  `hostname` 命中的主机，`*` 条目不计入，其余条目照常。
  `ca-p12`、`ca-passphrase`、`ca-keystore-name`、`keystore`、`p12`、
  `passphrase` 由宿主管理，不读。
- ***`[Script]`*** 行语法同[脚本](../script.md)，类型读 `http-request`、
  `http-response`、`cron`、`event`、`generic`、`rule`、`dns`；
  `event` 只认 `network-changed`、`engine-started`、`profile-reloaded`，
  其他事件不生效。`enable=false` 或 `enabled=false` 的行不生效。

`[Proxy]`、`[Proxy Group]`、`[proxy-groups]`、`[proxies]` 不生效。
`[Panel]`、`[Ponte]`、`[DHCP]`、`[SSID Setting]`、`[MTProto]`、
`[Snell Server]`、`[Replica]`、`[Tiles]`、`[Keystore]`、`[WireGuard]`、
`[WireGuard <名称>]`、`[Tailscale <名称>]` 等应用专属段与未列出的段不生效。
