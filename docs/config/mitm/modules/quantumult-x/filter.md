# 过滤规则 {#filter}

Quantumult X 过滤规则是逗号分隔的一行：先写类型与载荷，再写策略，最后按需添加选项。读取时会转换成 Concord 的规则，由类型决定如何匹配、策略决定命中后的处理。

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### 完整形式 {#full-form}

```text
<类型>,<载荷>,<策略>[,选项…]
```

各段两端的空白会被去掉。类型、载荷、策略要按顺序写出，选项接在策略之后并用逗号分隔。

### 类型与策略 {#type-and-policy}

类型比较时不区分大小写，没有缺省类型；策略也必须存在，不能省略来取得默认值。`final` 不在可用类型中，这类行会因规则位置语义而被忽略。

### 判定顺序 {#judging-order}

```text
host-suffix, ads.example.com, reject
host-suffix, example.com, direct
```

片段里的规则整体排在配置自身规则之前，彼此保持原文顺序。连接按规则顺序判定，第一条命中的规则决定策略。

### 策略段 {#policy-part}

策略段可以写后文列出的内置策略，也可以写任意名称；内置名之外的名字保持原文交给 `module-policy` 映射到配置中的出站。

### 选项段 {#options-part}

`force-cellular`、`multi-interface`、`multi-interface-balance` 和 `via-interface` 会在读取时被丢弃，不进入配置（即使写成带 `=` 的形式，也按键名丢弃）。其余选项原样交给规则读取器，其中 `no-resolve` 与 `extended-matching` 的作用见下文。

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
host-suffix, example.com, proxy, extended-matching
```

## `host` {#host}

```text
host, www.example.com, proxy
```

### 载荷 {#host-payload}

载荷是一个主机名，填写要匹配的目标域名；其中不能出现空白、逗号或括号。

### 省略时 {#host-omitted}

载荷必填；省略或留空会让这一行无法转换为有效规则而被忽略。

### `DOMAIN` 匹配 {#host-matching}

按 Surge `DOMAIN` 的方式比较：目标域名与载荷完全相同才命中，子域名不会命中。

### `extended-matching` {#host-extended-matching}

```text
host, www.example.com, proxy, extended-matching
```

加上 `extended-matching` 后，域名条件除了当前目标域名，还会尝试拨号名称、嗅探名称与 MITM 逐个路由请求时读到的 `Host` 头，详见后文同名选项。

## `host-suffix` {#host-suffix}

```text
host-suffix, example.com, reject
```

### 载荷 {#host-suffix-payload}

载荷是域名后缀，通常直接写域名而不带开头的点。

### 省略时 {#host-suffix-omitted}

载荷必填，缺失或为空时该行会被忽略。

### `DOMAIN-SUFFIX` 匹配 {#host-suffix-matching}

按 Surge `DOMAIN-SUFFIX` 的规则：目标域名等于载荷本身，或作为载荷的子域名时命中。

### 命中与不命中 {#host-suffix-examples}

```text
example.com
ads.example.com
badexample.com
```

以 `example.com` 为载荷时，`example.com` 与 `ads.example.com` 命中，`badexample.com` 不命中。

### `extended-matching` {#host-suffix-extended-matching}

带这个选项时，后缀条件也会尝试拨号名称、嗅探名称和 MITM 路由请求时读到的 `Host` 头。

## `host-keyword` {#host-keyword}

```text
host-keyword, ads, reject
```

### 载荷 {#host-keyword-payload}

载荷是一段出现在域名中的文字，不要求位于标签边界。

### 省略时 {#host-keyword-omitted}

载荷必填；留空或包含逗号时该行会被忽略。

### `DOMAIN-KEYWORD` 匹配 {#host-keyword-matching}

按 Surge `DOMAIN-KEYWORD` 处理：目标域名只要包含这段文字就命中，匹配位置不受标签边界限制。

### `extended-matching` {#host-keyword-extended-matching}

启用该选项时，关键字条件还会检查拨号名称、嗅探名称以及 MITM 逐个路由请求时的 `Host` 头。

## `host-wildcard` {#host-wildcard}

```text
host-wildcard, *.example.com, proxy
```

### 载荷 {#host-wildcard-payload}

载荷是带通配符的主机名模式。

### `*` 与 `?` {#host-wildcard-chars}

模式中 `*` 匹配零个或多个任意字符，`?` 恰好匹配一个字符。

### 省略时 {#host-wildcard-omitted}

载荷必填，缺失时该行无法读取而被忽略。

### `DOMAIN-WILDCARD` 匹配 {#host-wildcard-matching}

按 Surge `DOMAIN-WILDCARD` 的方式做通配匹配，`*` 可以跨过 `.` 匹配。

### `extended-matching` {#host-wildcard-extended-matching}

启用该选项时，通配条件除当前域名外还会匹配拨号名称、嗅探名称与 MITM 路由请求时的 `Host` 头。

## `ip-cidr` {#ip-cidr}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

### 载荷 {#ip-cidr-payload}

载荷是 IPv4 CIDR；只写单个 IPv4 地址时按 `/32` 处理。

### 省略 `no-resolve` 时 {#ip-cidr-omitted}

没写 `no-resolve` 时，域名目标会先触发 DNS 解析，再用解析出的 IP 判定是否落在该网段。

### `IP-CIDR` 匹配 {#ip-cidr-matching}

按 Surge `IP-CIDR` 的方式比对目标 IP 是否属于载荷网段。

### `no-resolve` 选项 {#ip-cidr-no-resolve}

写 `no-resolve` 时，域名目标不为本行解析，只有本来就是 IP 的目标会与该网段比较。

## `ip6-cidr` {#ip6-cidr}

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

### 载荷 {#ip6-cidr-payload}

载荷是 IPv6 CIDR；只写单个 IPv6 地址时按 `/128` 处理。

### 省略 `no-resolve` 时 {#ip6-cidr-omitted}

未写 `no-resolve` 时，域名目标会先解析地址，再判断解析结果是否落在该 IPv6 网段。

### `IP-CIDR6` 匹配 {#ip6-cidr-matching}

按 Surge `IP-CIDR6` 的方式比对目标 IPv6 地址。

### `no-resolve` 选项 {#ip6-cidr-no-resolve}

写 `no-resolve` 时不为域名目标解析；目标本身是 IP 时照常比较。

## `geoip` {#geoip}

```text
geoip, CN, direct
```

### 载荷 {#geoip-payload}

载荷是国家或地区代码，例如 `CN`。

### 省略 `no-resolve` 时 {#geoip-omitted}

未写 `no-resolve` 时，域名目标会先解析出 IP，再按这个 IP 所属国家判定。

### `GEOIP` 匹配 {#geoip-matching}

按 Surge `GEOIP` 的方式查询目标 IP 所属国家，结果与载荷一致时命中。

### `no-resolve` 选项 {#geoip-no-resolve}

写 `no-resolve` 时不因域名目标而解析，只对本身就是 IP 的目标做国家判定。

## `ip-asn` {#ip-asn}

```text
ip-asn, 13335, proxy
```

### 载荷 {#ip-asn-payload}

载荷是一个 ASN 编号，写作纯数字。

### 省略 `no-resolve` 时 {#ip-asn-omitted}

未写 `no-resolve` 时，域名目标先解析为 IP，再按这个 IP 所属的 ASN 判定。

### `IP-ASN` 匹配 {#ip-asn-matching}

按 Surge `IP-ASN` 的方式读取 `ASN.mmdb`，比对目标 IP 所属 ASN 是否为载荷编号。

### `ASN.mmdb` 未加载时 {#ip-asn-not-loaded}

数据库还没加载时，这一行按不命中处理。

### `no-resolve` 选项 {#ip-asn-no-resolve}

写 `no-resolve` 时不为域名目标解析；目标本身是 IP 时仍按 ASN 判定。

## `user-agent` {#user-agent}

```text
user-agent, *HttpDNS*, reject
```

### 载荷 {#user-agent-payload}

载荷是用于匹配 `User-Agent` 头的通配串；比较区分大小写，`*` 和 `?` 的用法与 `host-wildcard` 相同。

### `*` 与 `?` {#user-agent-chars}

`*` 代表零个或多个字符，`?` 代表一个字符；整个 `User-Agent` 头字符串都要符合这个通配模式。

### 省略时 {#user-agent-omitted}

载荷必填；留空或非法时该行会被忽略。

### `USER-AGENT` 匹配 {#user-agent-matching}

按 Surge `USER-AGENT` 的方式读取 HTTP 请求的 `User-Agent` 头并做区分大小写的通配比对；需要请求被读取后才能判定。

### 规则表位置 {#user-agent-position}

它与其他过滤规则一样排在配置规则之前，按规则表顺序判定；在读到 HTTP 请求前无法给出结果。

## `no-resolve` {#no-resolve}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### 位置 {#no-resolve-position}

写在策略段之后的选项段中，与其他选项一样以逗号分隔。

### 省略时 {#no-resolve-omitted}

不写该选项时，`ip-cidr`、`ip6-cidr`、`geoip`、`ip-asn` 四类规则遇到域名目标会触发 DNS 解析，再用解析出的 IP 判定。

### 域名目标 {#no-resolve-domain}

写了 `no-resolve` 时，本行不会为域名目标发起解析；目标本身就是 IP 地址时仍按 IP 比对。

### 更早规则已解析时 {#no-resolve-earlier}

如果前面的规则已经为这个目标触发过解析，本行会沿用已有的解析结果判定，不再另外查询。

### 作用范围 {#no-resolve-scope}

该选项只对 `ip-cidr`、`ip6-cidr`、`geoip`、`ip-asn` 四类 IP 相关规则有意义；写在其他类型上不改变匹配行为。

## `extended-matching` {#extended-matching}

```text
host-suffix, example.com, proxy, extended-matching
```

### 位置 {#extended-matching-position}

同样写在策略之后的选项段里，用逗号分隔。

### 省略时 {#extended-matching-omitted}

省略时，域名条件只用当前的目标名称判定：如果已经嗅探出名称，则以嗅探到的名称为准，不会再去尝试拨号名称或 `Host` 头。

### 四类行 {#extended-matching-types}

该选项只作用于 `host`、`host-suffix`、`host-keyword`、`host-wildcard` 四类行；开启后，这些行的域名条件还会检查下一节列出的名称。

### 匹配名称 {#extended-matching-names}

实际尝试的名称包括当前目标域名（有嗅探结果时是嗅探出的名称）、拨号时的原始名称，以及 MITM 引擎逐个路由请求时读到的 `Host` 头；任意一个名称符合条件，本行就命中。SNI 名称只有在开启嗅探时才能得到。

## 策略 {#policy}

内置策略名比较时不区分大小写：`direct` 与各种 `reject` 变体对应 Surge 的同名策略，小写 `proxy` 特别映射为 `PROXY`。其他写法保持原文，交给 `module-policy` 映射；未映射时按同名出站处理。

### `proxy` {#proxy}

```text
ip-cidr, 203.0.113.0/24, proxy
```

使用名为 `PROXY` 的出站。

### `direct` {#direct}

```text
host-suffix, example.com, direct
```

直接连接，不经过代理。

### `reject` {#reject}

```text
host-suffix, ads.example.com, reject
```

拒绝连接；MITM 引擎应答命中此策略的请求时返回 404 空响应。

### `reject-drop` {#reject-drop}

```text
host-suffix, ads.example.com, reject-drop
```

静默丢弃连接，不产生应答。

### `reject-no-drop` {#reject-no-drop}

```text
host-suffix, ads.example.com, reject-no-drop
```

按 `REJECT` 的方式拒绝，并在连接链中保留 `REJECT-NO-DROP` 这个内置名称。

### `reject-tinygif` {#reject-tinygif}

```text
host-suffix, ads.example.com, reject-tinygif
```

作为策略命中时，MITM 引擎返回 200 状态码和 1×1 GIF。

### `reject-dict` {#reject-dict}

```text
host-suffix, ads.example.com, reject-dict
```

作为策略命中时，MITM 引擎返回 200 状态码与正文 `{}`，内容类型为 `application/json`。

### `reject-array` {#reject-array}

```text
host-suffix, ads.example.com, reject-array
```

作为策略命中时，MITM 引擎返回 200 状态码与正文 `[]`，内容类型为 `application/json`。

### `reject-200` {#reject-200}

```text
host-suffix, ads.example.com, reject-200
```

作为策略命中时，MITM 引擎返回 200 状态码和空正文。
