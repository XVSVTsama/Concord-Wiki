# <span class="concord-new-title">规则、规则集与 IP 重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule}

每行形式为 `类型,载荷,策略[,选项…]`，排在配置自身规则之前，
模块间按模块顺序，段内按行序。省略本段时配置自身规则不变。

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

行尾空格后的 `//`、`#`、`;` 为注释。
双引号括起的载荷可含逗号。类型与选项不区分大小写。
端口载荷的形式为单值（`443`）、范围（`80-90`）、
多值（`80/443`），或比较（`>=8000`、`>8000`、`<=8000`、
`<8000`，`=>`、`=<` 同义）。

策略位于载荷之后，省略时为 `DIRECT`，
此时选项可直接跟在载荷之后：

| 策略 | 说明 |
|---|---|
| `DIRECT` | 直连 |
| `REJECT`、`REJECT-NO-DROP` | 拒绝 |
| `REJECT-DROP` | 拒绝，静默丢弃 |
| `REJECT-TINYGIF`、`REJECT-IMG` | 拒绝；MITM 的 HTTP 请求以极小 GIF 应答 |
| `REJECT-DICT`、`REJECT-ARRAY` | 拒绝；MITM 的 HTTP 请求以 `{}`、`[]` 应答 |
| `REJECT-200`、`REJECT-VIDEO` | 拒绝；MITM 的 HTTP 请求以 200 空响应应答 |
| 其他名字 | 最终出站为 `module-policy` 中对应的配置出站；无对应项时为同名出站 |

内建策略名不区分大小写；其他名字按原文对应
`module-policy` 与配置出站。选项位于策略之后：

| 选项 | 说明 |
|---|---|
| `no-resolve` | 命中时不触发 DNS 解析 |
| `extended-matching` | 域名同时匹配 SNI 与 Host 头 |
| `requires-resolve` | 脚本可读解析出的地址 |
| `update-interval=<秒>` | URL 规则集的更新间隔 |

`RULE-SET` 与 `DOMAIN-SET` 的载荷写法如下：

| 载荷写法 | 说明 |
|---|---|
| URL | 远程规则集 |
| `LAN`、`SYSTEM` | 内建集 |
| `[Ruleset <名称>]` 的名称 | 本模块声明的内联集 |
| 相对路径 | `attachments` 给出的文件 |

行首写 URL 时，该行同样为规则集规则，
策略跟在 URL 之后，如
`https://cdn.test/rules.list,REJECT`。

## <span class="concord-new-field">完整域名匹配（DOMAIN）</span> {#domain}

```text
[Rule]
DOMAIN,api.example.com,Proxy
```

载荷为完整域名，命中该域名本身。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">域名后缀匹配（DOMAIN-SUFFIX）</span> {#domain-suffix}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
```

载荷为域名后缀，命中该域名及其子域名。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">域名关键词匹配（DOMAIN-KEYWORD）</span> {#domain-keyword}

```text
[Rule]
DOMAIN-KEYWORD,example,Proxy
```

载荷为关键词，域名包含该子串时命中。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">域名通配符匹配（DOMAIN-WILDCARD）</span> {#domain-wildcard}

```text
[Rule]
DOMAIN-WILDCARD,*.example.com,Proxy
```

载荷为带 `*` 的通配模式，按模式命中域名。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">域名正则匹配（DOMAIN-REGEX）</span> {#domain-regex}

```text
[Rule]
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

载荷为正则，域名与正则命中时匹配。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">目标地址网段匹配（IP-CIDR）</span> {#ip-cidr}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

载荷为目标地址或 CIDR，前缀长度可省，单个地址按主机路由计。 `no-resolve` 适用于本类型。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">目标 IPv6 网段匹配（IP-CIDR6）</span> {#ip-cidr6}

```text
[Rule]
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

载荷为目标 IPv6 地址或 CIDR，前缀长度可省，单个地址按主机路由计。 `no-resolve` 适用于本类型。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">来源 IP 匹配（SRC-IP）</span> {#src-ip}

```text
[Rule]
SRC-IP,192.168.1.10,DIRECT
```

载荷为来源地址或 CIDR，前缀长度可省，单个地址按主机路由计。 最终规则的类型为 `SRC-IP-CIDR`。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">来源 IP 网段匹配（SRC-IP-CIDR）</span> {#src-ip-cidr}

```text
[Rule]
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

载荷为来源地址或 CIDR，前缀长度可省，单个地址按主机路由计。 最终规则的类型为 `SRC-IP-CIDR`，与 `SRC-IP` 相同。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">目标端口匹配（DEST-PORT）</span> {#dest-port}

```text
[Rule]
DEST-PORT,>=8000,Proxy
```

载荷为目标端口，形式为单值、范围、多值或比较，见页首。 最终规则的类型为 `DST-PORT`。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">目标端口匹配（DST-PORT）</span> {#dst-port}

```text
[Rule]
DST-PORT,443,Proxy
```

载荷为目标端口，形式为单值、范围、多值或比较，见页首。 最终规则的类型为 `DST-PORT`，与 `DEST-PORT` 相同。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">来源端口匹配（SRC-PORT）</span> {#src-port}

```text
[Rule]
SRC-PORT,1024-65535,DIRECT
```

载荷为来源端口，形式为单值、范围、多值或比较，见页首。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">入站端口匹配（IN-PORT）</span> {#in-port}

```text
[Rule]
IN-PORT,7890,DIRECT
```

载荷为入站端口，形式为单值、范围、多值或比较，见页首。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">进程名匹配（PROCESS-NAME）</span> {#process-name}

```text
[Rule]
PROCESS-NAME,example-app,DIRECT
```

载荷为进程名，按进程名命中。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">进程路径匹配（PROCESS-PATH）</span> {#process-path}

```text
[Rule]
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

载荷为进程路径，按进程路径命中。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">GeoIP 国家匹配（GEOIP）</span> {#geoip}

```text
[Rule]
GEOIP,CN,DIRECT,no-resolve
```

载荷为国家代码，按目标地址的 GeoIP 结果命中。 `no-resolve` 适用于本类型。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">目标 IP 所属 ASN 匹配（IP-ASN）</span> {#ip-asn}

```text
[Rule]
IP-ASN,13335,DIRECT,no-resolve
```

载荷为 ASN 号，按目标地址所属 ASN 命中。 `no-resolve` 适用于本类型。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">GeoSite 域名集匹配（GEOSITE）</span> {#geosite}

```text
[Rule]
GEOSITE,cn,DIRECT
```

载荷为 geosite 名，按该 geosite 集合命中域名。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">网络类型匹配（NETWORK）</span> {#network}

```text
[Rule]
NETWORK,UDP,DIRECT
```

载荷为 `TCP` 或 `UDP`，按连接的网络类型命中。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">协议类型匹配（PROTOCOL）</span> {#protocol}

```text
[Rule]
PROTOCOL,UDP,DIRECT
```

载荷为 `TCP` 或 `UDP`，按连接的网络类型命中。 最终规则的类型为 `NETWORK`。逻辑规则内 `PROTOCOL,QUIC` 与 `PROTOCOL,UDP` 命中相同流量。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">URL 正则匹配（URL-REGEX）</span> {#url-regex}

```text
[Rule]
URL-REGEX,^https://ads\.example\.com/,REJECT
```

载荷为 URL 正则，按请求的 URL 命中，载荷可含逗号。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">User-Agent 匹配（USER-AGENT）</span> {#user-agent}

```text
[Rule]
USER-AGENT,ExampleApp*,REJECT
```

载荷为 User-Agent 模式，按请求的 User-Agent 命中，载荷可含逗号。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">脚本判定规则（SCRIPT）</span> {#script}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

载荷为 `rule` 脚本名，该脚本回答规则是否命中，见[脚本](script.md#rule)。 `requires-resolve` 适用于本类型。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">规则集引用（RULE-SET）</span> {#rule-set}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
```

载荷为规则集来源，写法见下表；集内规则命中时本行命中。 `no-resolve` 与 URL 来源的 `update-interval=<秒>` 适用于本类型。最终规则为配置规则提供者加一条 `RULE-SET` 规则。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">域名集引用（DOMAIN-SET）</span> {#domain-set}

```text
[Rule]
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

载荷为域名集来源，写法同 `RULE-SET`；文件是一行一域名。 `no-resolve` 与 URL 来源的 `update-interval=<秒>` 适用于本类型。最终规则为域名行为的配置规则提供者加一条 `RULE-SET` 规则。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">全部子规则命中（AND）</span> {#and}

```text
[Rule]
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

载荷为括号括起的子规则组，形式 `((类型,载荷),(类型,载荷))`；全部子规则命中时本行命中。 子规则类型同本页各类型，子规则不带策略。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">任一子规则命中（OR）</span> {#or}

```text
[Rule]
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

载荷为括号括起的子规则组，形式 `((类型,载荷),(类型,载荷))`；任一子规则命中时本行命中。 子规则类型同本页各类型，子规则不带策略。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">子规则不命中（NOT）</span> {#not}

```text
[Rule]
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

载荷为括号括起的一个子规则，形式 `((类型,载荷))`；该子规则不命中时本行命中。 子规则类型同本页各类型，子规则不带策略。 行排在配置自身规则之前，模块间按模块顺序，段内按行序。策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-field">不触发 DNS 解析（no-resolve）</span> {#no-resolve}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

选项，位于策略之后；策略省略时可直接跟在载荷之后。
适用于 `IP-CIDR`、`IP-CIDR6`、`GEOIP`、`IP-ASN`
与规则集规则。带本选项时，该行命中判定不触发
DNS 解析。省略时命中判定可触发解析。

## <span class="concord-new-field">同时匹配 SNI 与 Host 头（extended-matching）</span> {#extended-matching}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

选项，位于策略之后；策略省略时可直接跟在载荷之后。
带本选项时，域名同时匹配 SNI 与 Host 头。
省略时域名按通常的域名匹配判定。

## <span class="concord-new-field">脚本可读解析地址（requires-resolve）</span> {#requires-resolve}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

选项，位于策略之后；策略省略时可直接跟在载荷之后。
适用于 [`SCRIPT`](#script) 规则。带本选项时，
脚本可读解析出的地址。省略时脚本读不到
该解析地址。

## <span class="concord-new-field">规则集更新间隔（update-interval）</span> {#update-interval}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
```

选项，形式为 `update-interval=<秒>`，位于策略之后。
适用于 URL 来源的 [`RULE-SET`](#rule-set) 与
[`DOMAIN-SET`](#domain-set)。值为更新间隔的秒数；
负数时不更新；省略时更新间隔为宿主缺省。

## <span class="concord-new-field">内联规则集段（[Ruleset <名称>]）</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

段内每行一条无策略规则，类型同 `[Rule]` 各类型，
行尾可带 `no-resolve`。引用形式是
`RULE-SET,<名称>,<策略>`，策略决定集内规则
命中后的出站，集内规则的 `no-resolve` 仍生效。
同名段在多个模块中出现时，最终为一个集，
包含各模块的行。省略本段时没有内联集。

## <span class="concord-new-field">IP 重写段（[IP Rewrite]）</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

每行形式为 `地址[/前缀] = 动作`，前缀长度可省，
单个地址按主机路由计。行排在配置自身规则之前，
与 `[Rule]` 行同属模块规则。动作不区分大小写：

| 动作 | 说明 |
|---|---|
| `reject` | 拒绝 |
| `drop` | 静默丢弃 |

`reject` 对应 `REJECT` 策略，`drop` 对应
`REJECT-DROP` 策略。省略本段时没有这类规则。
