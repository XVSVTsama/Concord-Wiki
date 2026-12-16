# <span class="concord-new-title">规则、规则集与 IP 重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule}

每行形式为 `类型,载荷,策略[,选项…]`。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

省略本段时配置自身规则不变。

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

### <span class="concord-new-title">注释</span>

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT // 注释
DOMAIN-SUFFIX,ads.example.com,REJECT # 注释
DOMAIN-SUFFIX,ads.example.com,REJECT ; 注释
```

行尾空格后的 `//`、`#`、`;` 为注释。

### <span class="concord-new-title">双引号载荷</span>

```text
[Rule]
URL-REGEX,"^https://ads\.example\.com/a,b",REJECT
```

双引号括起的载荷可含逗号。

### <span class="concord-new-title">类型与选项的大小写</span>

```text
[Rule]
domain-suffix,example.com,Proxy,EXTENDED-MATCHING
```

类型与选项不区分大小写。

### <span class="concord-new-title">端口载荷</span>

```text
[Rule]
DEST-PORT,443,Proxy
DEST-PORT,80-90,Proxy
DEST-PORT,80/443,Proxy
DEST-PORT,>=8000,Proxy
DEST-PORT,>8000,Proxy
DEST-PORT,<=8000,Proxy
DEST-PORT,<8000,Proxy
DEST-PORT,=>8000,Proxy
DEST-PORT,=<8000,Proxy
```

端口载荷的形式如上。

`=>`、`=<` 与 `>=`、`<=` 同义。

### <span class="concord-new-title">策略与选项的位置</span>

```text
[Rule]
DOMAIN-SUFFIX,example.com
IP-CIDR,10.0.0.0/8,no-resolve
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

策略位于载荷之后，省略时为 `DIRECT`。

策略省略时，选项可直接跟在载荷之后。

选项位于策略之后。

### <span class="concord-new-title">策略名对应</span>

```text
[Rule]
DOMAIN-SUFFIX,example.com,direct
DOMAIN-SUFFIX,example.net,Proxy
```

内建策略名不区分大小写。

其他名字按原文对应 `module-policy` 与配置出站。

最终出站为 `module-policy` 中对应的配置出站，无对应项时为同名出站。

### <span class="concord-new-title">行首 URL</span>

```text
[Rule]
https://cdn.test/rules.list,REJECT
```

行首写 URL 时，该行同样为规则集规则，策略跟在 URL 之后。

## <span class="concord-new-title">DIRECT</span> {#direct}

```text
[Rule]
DOMAIN-SUFFIX,example.com,DIRECT
```

直连。

## <span class="concord-new-title">REJECT</span> {#reject}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT
```

拒绝。

## <span class="concord-new-title">REJECT-NO-DROP</span> {#reject-no-drop}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-NO-DROP
```

拒绝。

## <span class="concord-new-title">REJECT-DROP</span> {#reject-drop}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-DROP
```

拒绝，静默丢弃。

## <span class="concord-new-title">REJECT-TINYGIF</span> {#reject-tinygif}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-TINYGIF
```

拒绝；MITM 的 HTTP 请求以极小 GIF 应答。

## <span class="concord-new-title">REJECT-IMG</span> {#reject-img}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-IMG
```

拒绝；MITM 的 HTTP 请求以极小 GIF 应答。

## <span class="concord-new-title">REJECT-DICT</span> {#reject-dict}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-DICT
```

拒绝；MITM 的 HTTP 请求以 `{}` 应答。

## <span class="concord-new-title">REJECT-ARRAY</span> {#reject-array}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-ARRAY
```

拒绝；MITM 的 HTTP 请求以 `[]` 应答。

## <span class="concord-new-title">REJECT-200</span> {#reject-200}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-200
```

拒绝；MITM 的 HTTP 请求以 200 空响应应答。

## <span class="concord-new-title">REJECT-VIDEO</span> {#reject-video}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-VIDEO
```

拒绝；MITM 的 HTTP 请求以 200 空响应应答。

## <span class="concord-new-title">DOMAIN</span> {#domain}

```text
[Rule]
DOMAIN,api.example.com,Proxy
```

载荷为完整域名，命中该域名本身。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DOMAIN-SUFFIX</span> {#domain-suffix}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
```

载荷为域名后缀，命中该域名及其子域名。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DOMAIN-KEYWORD</span> {#domain-keyword}

```text
[Rule]
DOMAIN-KEYWORD,example,Proxy
```

载荷为关键词，域名包含该子串时命中。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DOMAIN-WILDCARD</span> {#domain-wildcard}

```text
[Rule]
DOMAIN-WILDCARD,*.example.com,Proxy
```

载荷为带 `*` 的通配模式，按模式命中域名。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DOMAIN-REGEX</span> {#domain-regex}

```text
[Rule]
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

载荷为正则，域名与正则命中时匹配。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">IP-CIDR</span> {#ip-cidr}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

载荷为目标地址或 CIDR，前缀长度可省，单个地址按主机路由计。

`no-resolve` 适用于本类型。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">IP-CIDR6</span> {#ip-cidr6}

```text
[Rule]
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

载荷为目标 IPv6 地址或 CIDR，前缀长度可省，单个地址按主机路由计。

`no-resolve` 适用于本类型。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">SRC-IP</span> {#src-ip}

```text
[Rule]
SRC-IP,192.168.1.10,DIRECT
```

载荷为来源地址或 CIDR，前缀长度可省，单个地址按主机路由计。

最终规则的类型为 `SRC-IP-CIDR`。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">SRC-IP-CIDR</span> {#src-ip-cidr}

```text
[Rule]
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

载荷为来源地址或 CIDR，前缀长度可省，单个地址按主机路由计。

最终规则的类型为 `SRC-IP-CIDR`，与 `SRC-IP` 相同。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DEST-PORT</span> {#dest-port}

```text
[Rule]
DEST-PORT,>=8000,Proxy
```

载荷为目标端口，形式为单值、范围、多值或比较，见页首。

最终规则的类型为 `DST-PORT`。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DST-PORT</span> {#dst-port}

```text
[Rule]
DST-PORT,443,Proxy
```

载荷为目标端口，形式为单值、范围、多值或比较，见页首。

最终规则的类型为 `DST-PORT`，与 `DEST-PORT` 相同。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">SRC-PORT</span> {#src-port}

```text
[Rule]
SRC-PORT,1024-65535,DIRECT
```

载荷为来源端口，形式为单值、范围、多值或比较，见页首。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">IN-PORT</span> {#in-port}

```text
[Rule]
IN-PORT,7890,DIRECT
```

载荷为入站端口，形式为单值、范围、多值或比较，见页首。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">PROCESS-NAME</span> {#process-name}

```text
[Rule]
PROCESS-NAME,example-app,DIRECT
```

载荷为进程名，按进程名命中。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">PROCESS-PATH</span> {#process-path}

```text
[Rule]
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

载荷为进程路径，按进程路径命中。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">GEOIP</span> {#geoip}

```text
[Rule]
GEOIP,CN,DIRECT,no-resolve
```

载荷为国家代码，按目标地址的 GeoIP 结果命中。

`no-resolve` 适用于本类型。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">IP-ASN</span> {#ip-asn}

```text
[Rule]
IP-ASN,13335,DIRECT,no-resolve
```

载荷为 ASN 号，按目标地址所属 ASN 命中。

`no-resolve` 适用于本类型。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">GEOSITE</span> {#geosite}

```text
[Rule]
GEOSITE,cn,DIRECT
```

载荷为 geosite 名，按该 geosite 集合命中域名。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">NETWORK</span> {#network}

```text
[Rule]
NETWORK,UDP,DIRECT
NETWORK,TCP,DIRECT
```

载荷为 `TCP` 或 `UDP`，按连接的网络类型命中。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">PROTOCOL</span> {#protocol}

```text
[Rule]
PROTOCOL,UDP,DIRECT
PROTOCOL,TCP,DIRECT
AND,((PROTOCOL,QUIC),(DEST-PORT,443)),Proxy
```

载荷为 `TCP` 或 `UDP`，按连接的网络类型命中。

最终规则的类型为 `NETWORK`。

逻辑规则内 `PROTOCOL,QUIC` 与 `PROTOCOL,UDP` 命中相同流量。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">URL-REGEX</span> {#url-regex}

```text
[Rule]
URL-REGEX,^https://ads\.example\.com/,REJECT
```

载荷为 URL 正则，按请求的 URL 命中，载荷可含逗号。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">USER-AGENT</span> {#user-agent}

```text
[Rule]
USER-AGENT,ExampleApp*,REJECT
```

载荷为 User-Agent 模式，按请求的 User-Agent 命中，载荷可含逗号。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">SCRIPT</span> {#script}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

载荷为 `rule` 脚本名，该脚本回答规则是否命中，见[脚本](script.md#rule)。

`requires-resolve` 适用于本类型。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
```

### <span class="concord-new-title">载荷写法</span>

- URL：远程规则集
- `LAN`、`SYSTEM`：内建集
- `Mine`：`[Ruleset Mine]` 声明的内联集
- 相对路径：`attachments` 给出的文件

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT
RULE-SET,LAN,DIRECT
RULE-SET,SYSTEM,DIRECT
RULE-SET,Mine,REJECT
RULE-SET,rules.list,REJECT
```

载荷为规则集来源；集内规则命中时本行命中。

`no-resolve` 与 URL 来源的 `update-interval=<秒>` 适用于本类型。

最终规则为配置规则提供者加一条 `RULE-SET` 规则。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">DOMAIN-SET</span> {#domain-set}

```text
[Rule]
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

载荷为域名集来源，写法同 `RULE-SET`；文件是一行一域名。

`no-resolve` 与 URL 来源的 `update-interval=<秒>` 适用于本类型。

最终规则为域名行为的配置规则提供者加一条 `RULE-SET` 规则。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">AND</span> {#and}

```text
[Rule]
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

载荷为括号括起的子规则组，形式 `((类型,载荷),(类型,载荷))`；全部子规则命中时本行命中。

子规则类型同本页各类型，子规则不带策略。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">OR</span> {#or}

```text
[Rule]
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

载荷为括号括起的子规则组，形式 `((类型,载荷),(类型,载荷))`；任一子规则命中时本行命中。

子规则类型同本页各类型，子规则不带策略。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">NOT</span> {#not}

```text
[Rule]
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

载荷为括号括起的一个子规则，形式 `((类型,载荷))`；该子规则不命中时本行命中。

子规则类型同本页各类型，子规则不带策略。

行排在配置自身规则之前，模块间按模块顺序，段内按行序。

策略省略时为 `DIRECT`，选项可直接跟在载荷之后。

## <span class="concord-new-title">no-resolve</span> {#no-resolve}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

选项，位于策略之后；策略省略时可直接跟在载荷之后。

### <span class="concord-new-title">适用类型</span>

- `IP-CIDR`
- `IP-CIDR6`
- `GEOIP`
- `IP-ASN`
- 规则集规则

### <span class="concord-new-title">带本选项</span>

带本选项时，该行命中判定不触发 DNS 解析。

### <span class="concord-new-title">省略</span>

省略时命中判定可触发解析。

## <span class="concord-new-title">extended-matching</span> {#extended-matching}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

选项，位于策略之后；策略省略时可直接跟在载荷之后。

### <span class="concord-new-title">带本选项</span>

带本选项时，域名同时匹配 SNI 与 Host 头。

### <span class="concord-new-title">省略</span>

省略时域名按通常的域名匹配判定。

## <span class="concord-new-title">requires-resolve</span> {#requires-resolve}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

选项，位于策略之后；策略省略时可直接跟在载荷之后。

### <span class="concord-new-title">适用类型</span>

适用于 [`SCRIPT`](#script) 规则。

### <span class="concord-new-title">带本选项</span>

带本选项时，脚本可读解析出的地址。

### <span class="concord-new-title">省略</span>

省略时脚本读不到该解析地址。

## <span class="concord-new-title">update-interval</span> {#update-interval}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=-1
```

选项，形式为 `update-interval=<秒>`，位于策略之后。

### <span class="concord-new-title">适用类型</span>

适用于 URL 来源的 [`RULE-SET`](#rule-set) 与 [`DOMAIN-SET`](#domain-set)。

### <span class="concord-new-title">值</span>

值为更新间隔的秒数。

负数时不更新。

省略时更新间隔为宿主缺省。

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

段内每行一条无策略规则，类型同 `[Rule]` 各类型， 行尾可带 `no-resolve`。

### <span class="concord-new-title">引用形式</span>

```text
[Rule]
RULE-SET,Mine,REJECT
```

引用形式是 `RULE-SET,<名称>,<策略>`。

策略决定集内规则命中后的出站。

集内规则的 `no-resolve` 仍生效。

### <span class="concord-new-title">同名段</span>

同名段在多个模块中出现时，最终为一个集，包含各模块的行。

### <span class="concord-new-title">省略</span>

省略本段时没有内联集。

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

每行形式为 `地址[/前缀] = 动作`，前缀长度可省， 单个地址按主机路由计。

### <span class="concord-new-title">位置</span>

行排在配置自身规则之前，与 `[Rule]` 行同属模块规则。

### <span class="concord-new-title">动作的大小写</span>

动作不区分大小写。

### <span class="concord-new-title">省略</span>

省略本段时没有这类规则。

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

拒绝，对应 `REJECT` 策略。

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

静默丢弃，对应 `REJECT-DROP` 策略。
