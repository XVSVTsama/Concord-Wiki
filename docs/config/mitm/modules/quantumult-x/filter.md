# <span class="concord-new-title">过滤规则</span> <span class="concord-new-badge">✦ Concord 新增</span> {#filter}

过滤规则按域名、IP 等条件决定连接走哪条策略。一行一条：

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### <span class="concord-new-title">完整形式</span> {#full-form}

```text
<类型>,<载荷>,<策略>[,选项…]
```

各段两侧的空格不计。

### <span class="concord-new-title">类型与策略</span> {#type-and-policy}

类型不分大小写。策略必填。

### <span class="concord-new-title">判定顺序</span> {#judging-order}

```text
host-suffix, ads.example.com, reject
host-suffix, example.com, direct
```

模块规则排在配置规则之前，行与行之间保持片段中的顺序。连接按顺序判定，第一条命中的规则决定策略。

### <span class="concord-new-title">策略段</span> {#policy-part}

策略段的取值见下文各策略节。其余名字按原文经 `module-policy` 映射到配置中的出站名。

### <span class="concord-new-title">选项段</span> {#options-part}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
host-suffix, example.com, proxy, extended-matching
```

选项段位于策略之后。见下文 `no-resolve` 与 `extended-matching` 两节。

## <span class="concord-new-title">`host`</span> {#host}

```text
host, www.example.com, proxy
```

### <span class="concord-new-title">载荷</span> {#host-payload}

载荷是一个域名。

### <span class="concord-new-title">省略时</span> {#host-omitted}

类型段无默认。策略段必填，无默认策略。

### <span class="concord-new-title">`DOMAIN` 匹配</span> {#host-matching}

按 Surge 的 `DOMAIN` 匹配。目标域名与载荷完全相同时命中，子域名不命中。

### <span class="concord-new-title">`extended-matching`</span> {#host-extended-matching}

```text
host, www.example.com, proxy, extended-matching
```

选项段可带 `extended-matching`。同一域名条件同时匹配拨号所用名称、嗅探到的名称与请求的 `Host` 头。

## <span class="concord-new-title">`host-suffix`</span> {#host-suffix}

```text
host-suffix, example.com, reject
```

### <span class="concord-new-title">载荷</span> {#host-suffix-payload}

载荷是一个域名后缀。

### <span class="concord-new-title">省略时</span> {#host-suffix-omitted}

类型段无默认。策略段必填，无默认策略。

### <span class="concord-new-title">`DOMAIN-SUFFIX` 匹配</span> {#host-suffix-matching}

按 Surge 的 `DOMAIN-SUFFIX` 匹配。目标域名等于载荷，或是载荷的子域名时命中。

### <span class="concord-new-title">命中与不命中</span> {#host-suffix-examples}

```text
example.com
ads.example.com
badexample.com
```

上例命中 `example.com` 与 `ads.example.com`。不命中 `badexample.com`。

### <span class="concord-new-title">`extended-matching`</span> {#host-suffix-extended-matching}

选项段可带 `extended-matching`。判定对象同 `host` 一节所述。

## <span class="concord-new-title">`host-keyword`</span> {#host-keyword}

```text
host-keyword, ads, reject
```

### <span class="concord-new-title">载荷</span> {#host-keyword-payload}

载荷是域名中出现的一段文字。

### <span class="concord-new-title">省略时</span> {#host-keyword-omitted}

类型段无默认。策略段必填，无默认策略。

### <span class="concord-new-title">`DOMAIN-KEYWORD` 匹配</span> {#host-keyword-matching}

按 Surge 的 `DOMAIN-KEYWORD` 匹配。目标域名包含载荷文字时命中，不要求位于标签边界。

### <span class="concord-new-title">`extended-matching`</span> {#host-keyword-extended-matching}

选项段可带 `extended-matching`。判定对象同 `host` 一节所述。

## <span class="concord-new-title">`host-wildcard`</span> {#host-wildcard}

```text
host-wildcard, *.example.com, proxy
```

### <span class="concord-new-title">载荷</span> {#host-wildcard-payload}

载荷是带通配符的域名。

### <span class="concord-new-title">`*` 与 `?`</span> {#host-wildcard-chars}

`*` 匹配零个或多个字符。`?` 匹配一个字符。

### <span class="concord-new-title">省略时</span> {#host-wildcard-omitted}

类型段无默认。策略段必填，无默认策略。

### <span class="concord-new-title">`DOMAIN-WILDCARD` 匹配</span> {#host-wildcard-matching}

按 Surge 的 `DOMAIN-WILDCARD` 匹配。`*` 可以跨 `.` 匹配。

### <span class="concord-new-title">`extended-matching`</span> {#host-wildcard-extended-matching}

选项段可带 `extended-matching`。判定对象同 `host` 一节所述。

## <span class="concord-new-title">`ip-cidr`</span> {#ip-cidr}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

### <span class="concord-new-title">载荷</span> {#ip-cidr-payload}

载荷是 IPv4 CIDR，或单个 IPv4 地址。单个地址按 `/32` 计。

### <span class="concord-new-title">省略 `no-resolve` 时</span> {#ip-cidr-omitted}

不带 `no-resolve` 时，域名目标先解析为 IP。再判定是否落入载荷范围。

### <span class="concord-new-title">`IP-CIDR` 匹配</span> {#ip-cidr-matching}

按 Surge 的 `IP-CIDR` 匹配目标 IP。

### <span class="concord-new-title">`no-resolve` 选项</span> {#ip-cidr-no-resolve}

策略之后可带 `no-resolve` 选项。见下文该节。

## <span class="concord-new-title">`ip6-cidr`</span> {#ip6-cidr}

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

### <span class="concord-new-title">载荷</span> {#ip6-cidr-payload}

载荷是 IPv6 CIDR，或单个 IPv6 地址。单个地址按 `/128` 计。

### <span class="concord-new-title">省略 `no-resolve` 时</span> {#ip6-cidr-omitted}

不带 `no-resolve` 时，域名目标先解析为 IP。再判定是否落入载荷范围。

### <span class="concord-new-title">`IP-CIDR6` 匹配</span> {#ip6-cidr-matching}

按 Surge 的 `IP-CIDR6` 匹配目标 IPv6 地址。

### <span class="concord-new-title">`no-resolve` 选项</span> {#ip6-cidr-no-resolve}

策略之后可带 `no-resolve` 选项。见下文该节。

## <span class="concord-new-title">`geoip`</span> {#geoip}

```text
geoip, CN, direct
```

### <span class="concord-new-title">载荷</span> {#geoip-payload}

载荷是国家代码。

### <span class="concord-new-title">省略 `no-resolve` 时</span> {#geoip-omitted}

不带 `no-resolve` 时，域名目标先解析为 IP。再判定所属国家。

### <span class="concord-new-title">`GEOIP` 匹配</span> {#geoip-matching}

按 Surge 的 `GEOIP` 匹配。目标 IP 所属国家与载荷相同时命中。

### <span class="concord-new-title">`no-resolve` 选项</span> {#geoip-no-resolve}

策略之后可带 `no-resolve` 选项。见下文该节。

## <span class="concord-new-title">`ip-asn`</span> {#ip-asn}

```text
ip-asn, 13335, proxy
```

### <span class="concord-new-title">载荷</span> {#ip-asn-payload}

载荷是 ASN 数字。

### <span class="concord-new-title">省略 `no-resolve` 时</span> {#ip-asn-omitted}

不带 `no-resolve` 时，域名目标先解析为 IP。再判定所属 ASN。

### <span class="concord-new-title">`IP-ASN` 匹配</span> {#ip-asn-matching}

按 Surge 的 `IP-ASN` 匹配目标 IP 所属的 ASN。依据 `ASN.mmdb`。

### <span class="concord-new-title">`ASN.mmdb` 未加载时</span> {#ip-asn-not-loaded}

该文件尚未加载时，本行不命中。

### <span class="concord-new-title">`no-resolve` 选项</span> {#ip-asn-no-resolve}

策略之后可带 `no-resolve` 选项。见下文该节。

## <span class="concord-new-title">`user-agent`</span> {#user-agent}

```text
user-agent, *HttpDNS*, reject
```

### <span class="concord-new-title">载荷</span> {#user-agent-payload}

载荷是 User-Agent 匹配串。区分大小写。

### <span class="concord-new-title">`*` 与 `?`</span> {#user-agent-chars}

`*` 匹配零个或多个字符。`?` 匹配一个字符。

### <span class="concord-new-title">省略时</span> {#user-agent-omitted}

类型段无默认。策略段必填，无默认策略。

### <span class="concord-new-title">`USER-AGENT` 匹配</span> {#user-agent-matching}

按 Surge 的 `USER-AGENT` 匹配 HTTP 请求的 `User-Agent` 头。

### <span class="concord-new-title">规则表位置</span> {#user-agent-position}

本行在规则表中的位置同其他过滤规则：排在配置规则之前。按片段中的行序判定。

## <span class="concord-new-title">`no-resolve`</span> {#no-resolve}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### <span class="concord-new-title">位置</span> {#no-resolve-position}

取值是选项段中的字面 `no-resolve`。位于策略段之后。

### <span class="concord-new-title">省略时</span> {#no-resolve-omitted}

省略时，四类行对域名目标触发 DNS 解析，以解析出的 IP 判定：

- `ip-cidr`
- `ip6-cidr`
- `geoip`
- `ip-asn`

### <span class="concord-new-title">域名目标</span> {#no-resolve-domain}

带本选项时，域名目标不为本行解析。目标本身是 IP 时照常判定。

### <span class="concord-new-title">更早规则已解析时</span> {#no-resolve-earlier}

更早的规则已经触发解析时，本行仍以解析结果判定。

### <span class="concord-new-title">作用范围</span> {#no-resolve-scope}

本选项只对上述四类按目标 IP 判定的行起作用。

## <span class="concord-new-title">`extended-matching`</span> {#extended-matching}

```text
host-suffix, example.com, proxy, extended-matching
```

### <span class="concord-new-title">位置</span> {#extended-matching-position}

取值是选项段中的字面 `extended-matching`。位于策略段之后。

### <span class="concord-new-title">省略时</span> {#extended-matching-omitted}

省略时，域名条件只按目标域名判定。

### <span class="concord-new-title">四类行</span> {#extended-matching-types}

带本选项时，四类行的域名条件同时匹配下节所列名称：

- `host`
- `host-suffix`
- `host-keyword`
- `host-wildcard`

### <span class="concord-new-title">匹配名称</span> {#extended-matching-names}

除目标域名外，同时匹配：

- 拨号所用名称
- 嗅探到的名称（SNI 需开启嗅探）
- 请求的 `Host` 头（MITM 引擎逐个路由请求时）

任一命中即命中本行。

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
