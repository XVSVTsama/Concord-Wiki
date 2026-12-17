# <span class="concord-new-title">规则</span> <span class="concord-new-badge">✦ Concord 引入</span> {#rule}

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

行排在配置自身规则之前，模块间按模块顺序、段内按行序，省略本段时配置自身规则不变；注释以 `//`、`#`、`;` 起，双引号括起的载荷可含逗号，类型与选项不区分大小写，策略省略时为 `DIRECT`（选项可直接跟在载荷之后），行首写 URL 时该行同样为规则集规则。

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT // 注释
URL-REGEX,"^https://ads\.example\.com/a,b",REJECT
domain-suffix,example.com,Proxy,EXTENDED-MATCHING
IP-CIDR,10.0.0.0/8,no-resolve
https://cdn.test/rules.list,REJECT
```

端口载荷可写单个端口、范围（`80-90`）、多值（`80/443`）与比较（`>=8000`、`>8000`、`<=8000`、`<8000`，`=>`、`=<` 与 `>=`、`<=` 同义）；内建策略名不区分大小写，其他名字按原文对应 `module-policy` 与配置出站，最终出站为 `module-policy` 中对应的配置出站、无对应项时为同名出站。

## <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com,DIRECT
```

直连。

## <span class="concord-new-title">REJECT</span> {#reject}

```text
DOMAIN-SUFFIX,example.com,REJECT
```

拒绝。

## <span class="concord-new-title">REJECT-NO-DROP</span> {#reject-no-drop}

```text
DOMAIN-SUFFIX,example.com,REJECT-NO-DROP
```

拒绝。

## <span class="concord-new-title">REJECT-DROP</span> {#reject-drop}

```text
DOMAIN-SUFFIX,example.com,REJECT-DROP
```

拒绝，静默丢弃。

## <span class="concord-new-title">REJECT-TINYGIF</span> {#reject-tinygif}

```text
DOMAIN-SUFFIX,example.com,REJECT-TINYGIF
```

拒绝；MITM 的 HTTP 请求以极小 GIF 应答。

## <span class="concord-new-title">REJECT-IMG</span> {#reject-img}

```text
DOMAIN-SUFFIX,example.com,REJECT-IMG
```

拒绝；MITM 的 HTTP 请求以极小 GIF 应答。

## <span class="concord-new-title">REJECT-DICT</span> {#reject-dict}

```text
DOMAIN-SUFFIX,example.com,REJECT-DICT
```

拒绝；MITM 的 HTTP 请求以 `{}` 应答。

## <span class="concord-new-title">REJECT-ARRAY</span> {#reject-array}

```text
DOMAIN-SUFFIX,example.com,REJECT-ARRAY
```

拒绝；MITM 的 HTTP 请求以 `[]` 应答。

## <span class="concord-new-title">REJECT-200</span> {#reject-200}

```text
DOMAIN-SUFFIX,example.com,REJECT-200
```

拒绝；MITM 的 HTTP 请求以 200 空响应应答。

## <span class="concord-new-title">REJECT-VIDEO</span> {#reject-video}

```text
DOMAIN-SUFFIX,example.com,REJECT-VIDEO
```

拒绝；MITM 的 HTTP 请求以 200 空响应应答。

## <span class="concord-new-title">DOMAIN</span> {#domain}

```text
DOMAIN,api.example.com,Proxy
```

载荷为完整域名，命中该域名本身。

## <span class="concord-new-title">DOMAIN-SUFFIX</span> {#domain-suffix}

```text
DOMAIN-SUFFIX,example.com,Proxy
```

载荷为域名后缀，命中该域名及其子域名。

## <span class="concord-new-title">DOMAIN-KEYWORD</span> {#domain-keyword}

```text
DOMAIN-KEYWORD,example,Proxy
```

载荷为关键词，域名包含该子串时命中。

## <span class="concord-new-title">DOMAIN-WILDCARD</span> {#domain-wildcard}

```text
DOMAIN-WILDCARD,*.example.com,Proxy
```

载荷为带 `*` 的通配模式，按模式命中域名。

## <span class="concord-new-title">DOMAIN-REGEX</span> {#domain-regex}

```text
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

载荷为正则，域名与正则命中时匹配。

## <span class="concord-new-title">IP-CIDR</span> {#ip-cidr}

```text
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

载荷为目标地址或 CIDR（前缀长度可省，单个地址按主机路由计），`no-resolve` 适用于本类型。

## <span class="concord-new-title">IP-CIDR6</span> {#ip-cidr6}

```text
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

载荷为目标 IPv6 地址或 CIDR（前缀长度可省，单个地址按主机路由计），`no-resolve` 适用于本类型。

## <span class="concord-new-title">SRC-IP</span> {#src-ip}

```text
SRC-IP,192.168.1.10,DIRECT
```

载荷为来源地址或 CIDR（前缀长度可省，单个地址按主机路由计），最终规则的类型为 `SRC-IP-CIDR`。

## <span class="concord-new-title">SRC-IP-CIDR</span> {#src-ip-cidr}

```text
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

载荷为来源地址或 CIDR（前缀长度可省，单个地址按主机路由计），最终规则的类型为 `SRC-IP-CIDR`，与 `SRC-IP` 相同。

## <span class="concord-new-title">DEST-PORT</span> {#dest-port}

```text
DEST-PORT,>=8000,Proxy
```

载荷为目标端口，最终规则的类型为 `DST-PORT`。

## <span class="concord-new-title">DST-PORT</span> {#dst-port}

```text
DST-PORT,443,Proxy
```

载荷为目标端口，最终规则的类型为 `DST-PORT`，与 `DEST-PORT` 相同。

## <span class="concord-new-title">SRC-PORT</span> {#src-port}

```text
SRC-PORT,1024-65535,DIRECT
```

载荷为来源端口。

## <span class="concord-new-title">IN-PORT</span> {#in-port}

```text
IN-PORT,7890,DIRECT
```

载荷为入站端口。

## <span class="concord-new-title">PROCESS-NAME</span> {#process-name}

```text
PROCESS-NAME,example-app,DIRECT
```

载荷为进程名，按进程名命中。

## <span class="concord-new-title">PROCESS-PATH</span> {#process-path}

```text
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

载荷为进程路径，按进程路径命中。

## <span class="concord-new-title">GEOIP</span> {#geoip}

```text
GEOIP,CN,DIRECT,no-resolve
```

载荷为国家代码，按目标地址的 GeoIP 结果命中，`no-resolve` 适用于本类型。

## <span class="concord-new-title">IP-ASN</span> {#ip-asn}

```text
IP-ASN,13335,DIRECT,no-resolve
```

载荷为 ASN 号，按目标地址所属 ASN 命中，`no-resolve` 适用于本类型。

## <span class="concord-new-title">GEOSITE</span> {#geosite}

```text
GEOSITE,cn,DIRECT
```

载荷为 geosite 名，按该 geosite 集合命中域名。

## <span class="concord-new-title">NETWORK</span> {#network}

```text
NETWORK,UDP,DIRECT
NETWORK,TCP,DIRECT
```

载荷为 `TCP` 或 `UDP`，按连接的网络类型命中。

## <span class="concord-new-title">PROTOCOL</span> {#protocol}

```text
PROTOCOL,UDP,DIRECT
PROTOCOL,TCP,DIRECT
AND,((PROTOCOL,QUIC),(DEST-PORT,443)),Proxy
```

载荷为 `TCP` 或 `UDP`、按连接的网络类型命中，最终规则的类型为 `NETWORK`，逻辑规则内 `PROTOCOL,QUIC` 与 `PROTOCOL,UDP` 命中相同流量。

## <span class="concord-new-title">URL-REGEX</span> {#url-regex}

```text
URL-REGEX,^https://ads\.example\.com/,REJECT
```

载荷为 URL 正则，按请求的 URL 命中，载荷可含逗号。

## <span class="concord-new-title">USER-AGENT</span> {#user-agent}

```text
USER-AGENT,ExampleApp*,REJECT
```

载荷为 User-Agent 模式，按请求的 User-Agent 命中，载荷可含逗号。

## <span class="concord-new-title">SCRIPT</span> {#script}

```text
SCRIPT,pick,Proxy,requires-resolve
```

载荷为 `rule` 脚本名，该脚本回答规则是否命中（见[脚本](script.md#rule)），`requires-resolve` 适用于本类型。

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```text
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,LAN,DIRECT
RULE-SET,SYSTEM,DIRECT
RULE-SET,Mine,REJECT
RULE-SET,rules.list,REJECT
```

载荷为规则集来源（URL 为远程规则集，`LAN`、`SYSTEM` 为内建集，`Mine` 为 `[Ruleset Mine]` 声明的内联集，相对路径为 `attachments` 给出的文件），集内规则命中时本行命中；`no-resolve` 与 URL 来源的 `update-interval=<秒>` 适用于本类型，最终规则为配置规则提供者加一条 `RULE-SET` 规则。集内再嵌套 `RULE-SET` 或 `DOMAIN-SET` 时拒绝该条目。

## <span class="concord-new-title">DOMAIN-SET</span> {#domain-set}

```text
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

载荷为域名集来源、写法同 `RULE-SET`，文件是一行一域名；`no-resolve` 与 URL 来源的 `update-interval=<秒>` 适用于本类型，最终规则为域名行为的配置规则提供者加一条 `RULE-SET` 规则。集内再嵌套 `RULE-SET` 或 `DOMAIN-SET` 时拒绝该条目。

## <span class="concord-new-title">AND</span> {#and}

```text
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

载荷为子规则组，全部子规则命中时本行命中，子规则类型同本页各类型且不带策略。

## <span class="concord-new-title">OR</span> {#or}

```text
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

载荷为子规则组，任一子规则命中时本行命中，子规则类型同本页各类型且不带策略。

## <span class="concord-new-title">NOT</span> {#not}

```text
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

载荷为一个子规则，该子规则不命中时本行命中，子规则类型同本页各类型且不带策略。

## <span class="concord-new-title">no-resolve</span> {#no-resolve}

```text
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

适用于 `IP-CIDR`、`IP-CIDR6`、`GEOIP`、`IP-ASN` 与规则集规则；带本选项时该行命中判定不触发 DNS 解析，省略时可触发解析。

## <span class="concord-new-title">extended-matching</span> {#extended-matching}

```text
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

只有启用嗅探时，本选项才使域名同时匹配拨号主机名、SNI 与 Host 头；未启用嗅探时按通常的域名匹配判定。

## <span class="concord-new-title">requires-resolve</span> {#requires-resolve}

```text
SCRIPT,pick,Proxy,requires-resolve
```

适用于 [`SCRIPT`](#script) 规则；带本选项时脚本可读解析出的地址，省略时读不到该解析地址。

## <span class="concord-new-title">update-interval</span> {#update-interval}

```text
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=-1
```

适用于 URL 来源的 [`RULE-SET`](#rule-set) 与 [`DOMAIN-SET`](#domain-set)，选项键名 `update-interval` 区分大小写，值为更新间隔的秒数，负数时不更新，省略时为宿主缺省。
