# <span class="concord-new-title">过滤规则</span> <span class="concord-new-badge">✦ Concord 新增</span> {#filter}

过滤规则按域名、IP 等条件决定连接走哪条策略。一行一条：

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

完整形式是 `<类型>,<载荷>,<策略>[,选项…]`，各段两侧的空格
不计。类型不分大小写，策略必填。模块规则排在配置规则之前，
行与行之间保持片段中的顺序；连接按顺序判定，第一条命中的
规则决定策略。

策略段的取值见下文各策略节；其余名字按原文经 `module-policy` 映射到配置中的出站名。选项段位于策略之后，见下文 `no-resolve` 与 `extended-matching` 两节。

## <span class="concord-new-title">`host`</span> {#host}

载荷：一个域名。省略时：类型段无默认；策略段必填，无默认策略。

```text
host, www.example.com, proxy
```

按 Surge 的 `DOMAIN` 匹配：目标域名与载荷完全相同时命中，
子域名不命中。选项段可带 `extended-matching`，使同一域名
条件同时匹配拨号所用名称、嗅探到的名称与请求的 `Host` 头。

## <span class="concord-new-title">`host-suffix`</span> {#host-suffix}

载荷：一个域名后缀。省略时：类型段无默认；策略段必填，无默认策略。

```text
host-suffix, example.com, reject
```

按 Surge 的 `DOMAIN-SUFFIX` 匹配：目标域名等于载荷，或是
载荷的子域名时命中；上例命中 `example.com` 与
`ads.example.com`，不命中 `badexample.com`。选项段可带
`extended-matching`，判定对象同 `host` 一节所述。

## <span class="concord-new-title">`host-keyword`</span> {#host-keyword}

载荷：域名中出现的一段文字。省略时：类型段无默认；策略段必填，无默认策略。

```text
host-keyword, ads, reject
```

按 Surge 的 `DOMAIN-KEYWORD` 匹配：目标域名包含载荷文字时
命中，不要求位于标签边界。选项段可带 `extended-matching`，
判定对象同 `host` 一节所述。

## <span class="concord-new-title">`host-wildcard`</span> {#host-wildcard}

载荷：带通配符的域名，`*` 匹配零个或多个字符，`?` 匹配一个字符。省略时：类型段无默认；策略段必填，无默认策略。

```text
host-wildcard, *.example.com, proxy
```

按 Surge 的 `DOMAIN-WILDCARD` 匹配，`*` 可以跨 `.` 匹配。
选项段可带 `extended-matching`，判定对象同 `host` 一节所述。

## <span class="concord-new-title">`ip-cidr`</span> {#ip-cidr}

载荷：IPv4 CIDR，或单个 IPv4 地址；单个地址按 `/32` 计。省略时：不带 `no-resolve` 时，域名目标先解析为 IP 再判定是否落入载荷范围。

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

按 Surge 的 `IP-CIDR` 匹配目标 IP。策略之后可带
`no-resolve` 选项，见下文该节。

## <span class="concord-new-title">`ip6-cidr`</span> {#ip6-cidr}

载荷：IPv6 CIDR，或单个 IPv6 地址；单个地址按 `/128` 计。省略时：不带 `no-resolve` 时，域名目标先解析为 IP 再判定是否落入载荷范围。

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

按 Surge 的 `IP-CIDR6` 匹配目标 IPv6 地址。策略之后可带
`no-resolve` 选项，见下文该节。

## <span class="concord-new-title">`geoip`</span> {#geoip}

载荷：国家代码。省略时：不带 `no-resolve` 时，域名目标先解析为 IP 再判定所属国家。

```text
geoip, CN, direct
```

按 Surge 的 `GEOIP` 匹配：目标 IP 所属国家与载荷相同时
命中。策略之后可带 `no-resolve` 选项，见下文该节。

## <span class="concord-new-title">`ip-asn`</span> {#ip-asn}

载荷：ASN 数字。省略时：不带 `no-resolve` 时，域名目标先解析为 IP 再判定所属 ASN。

```text
ip-asn, 13335, proxy
```

按 Surge 的 `IP-ASN` 匹配目标 IP 所属的 ASN，依据
`ASN.mmdb`；该文件尚未加载时本行不命中。策略之后可带
`no-resolve` 选项，见下文该节。

## <span class="concord-new-title">`user-agent`</span> {#user-agent}

载荷：User-Agent 匹配串，`*` 匹配零个或多个字符，`?`匹配一个字符，区分大小写。省略时：类型段无默认；策略段必填，无默认策略。

```text
user-agent, *HttpDNS*, reject
```

按 Surge 的 `USER-AGENT` 匹配 HTTP 请求的 `User-Agent` 头。
本行在规则表中的位置同其他过滤规则：排在配置规则之前，
按片段中的行序判定。

## <span class="concord-new-title">`no-resolve`</span> {#no-resolve}

取值：选项段中的字面 `no-resolve`，位于策略段之后。省略时：`ip-cidr`、`ip6-cidr`、`geoip`、`ip-asn` 四类行对域名目标触发 DNS 解析，以解析出的 IP 判定。

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

带本选项时，域名目标不为本行解析；目标本身是 IP 时照常
判定。更早的规则已经触发解析时，本行仍以解析结果判定。
本选项只对上述四类按目标 IP 判定的行起作用。

## <span class="concord-new-title">`extended-matching`</span> {#extended-matching}

取值：选项段中的字面 `extended-matching`，位于策略段之后。省略时：域名条件只按目标域名判定。

```text
host-suffix, example.com, proxy, extended-matching
```

带本选项时，`host`、`host-suffix`、`host-keyword`、
`host-wildcard` 四类行的域名条件除目标域名外，同时匹配
拨号所用名称与嗅探到的名称（SNI 需开启嗅探）；MITM 引擎
逐个路由请求时，还匹配请求的 `Host` 头。任一命中即命中
本行。

## <span class="concord-new-title">策略</span> {#policy}

### <span class="concord-new-title">`proxy`</span> {#proxy}

```text
ip-cidr, 203.0.113.0/24, proxy
```

`proxy` 同 `PROXY`。

### <span class="concord-new-title">`direct`</span> {#direct}

```text
host-suffix, example.com, direct
```

`direct` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject`</span> {#reject}

```text
host-suffix, ads.example.com, reject
```

`reject` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject-drop`</span> {#reject-drop}

```text
host-suffix, ads.example.com, reject-drop
```

`reject-drop` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject-no-drop`</span> {#reject-no-drop}

```text
host-suffix, ads.example.com, reject-no-drop
```

`reject-no-drop` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject-tinygif`</span> {#reject-tinygif}

```text
host-suffix, ads.example.com, reject-tinygif
```

`reject-tinygif` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
host-suffix, ads.example.com, reject-dict
```

`reject-dict` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
host-suffix, ads.example.com, reject-array
```

`reject-array` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。

### <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
host-suffix, ads.example.com, reject-200
```

`reject-200` 不分大小写，作用同 Surge `[Rule]` 中的同名策略。
