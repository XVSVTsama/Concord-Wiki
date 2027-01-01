---
description: "Concord 路由规则：规则、匹配顺序、全部规则类型与修饰符、内置策略。"
---

# 路由规则

所有规则放在 `rules` 列表里，每一行的基本结构为 `类型,条件,目标[,附加参数]`。

目标可以是节点名、代理组名或[内置策略](#内置策略)名；规则类型不区分大小写。`MATCH` 不需要条件，写法是 `MATCH,目标`。

```{.yaml linenums="1"}
rules:
- DOMAIN,ad.com,REJECT
- DOMAIN-SUFFIX,google.com,auto
- DOMAIN-KEYWORD,google,auto
- DOMAIN-WILDCARD,*.google.com,auto
- DOMAIN-REGEX,^abc.*com,PROXY
- GEOSITE,youtube,PROXY

- IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
- IP-CIDR6,2620:0:2d0:200::7/32,auto
- IP-SUFFIX,8.8.8.8/24,PROXY
- IP-ASN,13335,DIRECT
- GEOIP,CN,DIRECT

- SRC-GEOIP,cn,DIRECT
- SRC-IP-ASN,9808,DIRECT
- SRC-IP-CIDR,192.168.1.201/32,DIRECT
- SRC-IP-SUFFIX,192.168.1.201/8,DIRECT

- DST-PORT,80,DIRECT
- SRC-PORT,7777,DIRECT

- IN-PORT,7890,PROXY
- IN-TYPE,SOCKS/HTTP,PROXY
- IN-USER,user1,PROXY
- IN-NAME,ss,PROXY
- REMATCH-NAME,rematch1,PROXY

- PROCESS-PATH,/usr/bin/wget,PROXY
- PROCESS-PATH,C:\Program Files\Google\Chrome\Application\chrome.exe,PROXY
- PROCESS-PATH-WILDCARD,/usr/*/wget,PROXY
- PROCESS-PATH-REGEX,.*bin/wget,PROXY
- PROCESS-PATH-REGEX,(?i).*Application\\chrome.*,PROXY

- PROCESS-NAME,curl,PROXY
- PROCESS-NAME,chrome.exe,PROXY
- PROCESS-NAME,com.termux,PROXY
- PROCESS-NAME-WILDCARD,*telegram*,PROXY
- PROCESS-NAME-REGEX,curl$,PROXY
- PROCESS-NAME-REGEX,(?i)Telegram,PROXY
- PROCESS-NAME-REGEX,.*telegram.*,PROXY
- UID,1001,DIRECT

- NETWORK,udp,DIRECT
- DSCP,4,DIRECT

- URL-REGEX,"^https://example\.com/ads/",REJECT-TINYGIF
- USER-AGENT,*HttpDNS*,REJECT
- SCRIPT,ad-check,REJECT

- RULE-SET,providername,proxy
- AND,((DOMAIN,baidu.com),(NETWORK,UDP)),DIRECT
- OR,((NETWORK,UDP),(DOMAIN,baidu.com)),REJECT
- NOT,((DOMAIN,baidu.com)),PROXY
- SUB-RULE,(NETWORK,tcp),sub-rule

- MATCH,auto
```

### DOMAIN

规则中的域名与请求域名完全一致时命中。

### DOMAIN-SUFFIX

按域名后缀匹配，范围包含后缀域名本身及其子域名。

例如条件 `google.com` 会命中 `www.google.com`、`mail.google.com` 和 `google.com`，却不会命中 `content-google.com`。

### DOMAIN-KEYWORD

检查域名中是否包含给出的关键字。

### DOMAIN-WILDCARD

按通配符模式匹配，支持 `*`（零个或多个字符）与 `?`（恰好一个字符）。

这里的 `*` 能跨过 `.`，与规则集合 `domain` 条目限制一级标签的通配规则不同。

### DOMAIN-REGEX

用正则表达式匹配域名，默认不区分大小写。正则内部可以出现逗号，解析时以最后一个逗号之后的字段作为目标。

正则按 Rust `regex` 语义匹配；不支持 `.NET` 专有语法（例如 `(?n)` 选项或 `\cA` 控制字符转义），这类模式会使配置加载失败。

### GEOSITE

查询 GeoSite 数据中某个类别所包含的域名，例如 `GEOSITE,youtube,PROXY`。

在类别前加 `!` 表示取反，例如 `GEOSITE,!cn,PROXY`。类别后可以用 `@属性` 只匹配带特定属性的记录，例如 `GEOSITE,google@ads,PROXY`；连续写多个 `@属性` 时，条目必须同时具备这些属性。

### IP-CIDR

匹配目标 IP 是否落在给定网段内，IPv4 与 IPv6 网段都支持。

### IP-CIDR6

`IP-CIDR6` 与 `IP-CIDR` 行为一致，同样接受 IPv4 和 IPv6 网段；它只是 `IP-CIDR` 的别名。

### IP-SUFFIX

按地址末尾的指定位数匹配目标 IP，写法为地址加 `/位数`，IPv4 与 IPv6 均可。

### IP-ASN

按 ASN 匹配目标 IP，数据来自 `ASN.mmdb`；该文件尚未加载时这条规则不命中，即使把它放进 `NOT` 里，也不会因此变成命中。

### GEOIP

按国家代码匹配目标 IP，数据来自 mmdb。在代码前加 `!` 可以反转结果，比如 `GEOIP,!CN,PROXY`；`LAN` 用来匹配局域网地址。

### SRC-GEOIP

按国家代码匹配来源 IP，同样支持 `!` 反转和 `LAN`。

### SRC-IP-ASN

按 ASN 匹配来源 IP，同样依赖 `ASN.mmdb`；文件未加载完成时不会命中。

### SRC-IP-CIDR

匹配来源 IP 是否位于给定网段内。

### SRC-IP-SUFFIX

按末尾位数匹配来源 IP 地址。

### DST-PORT

匹配请求要访问的目标端口。可以写单个端口、`起始-结束` 范围，也可以用 `/` 连接多个端口或范围，例如 `80/443`、`1000-2000`。

### SRC-PORT

匹配发起请求的客户端端口。

### IN-PORT

匹配请求进入时监听的[入站端口](../inbound/listeners/index.md#port)。

### IN-TYPE

匹配请求来自哪种[入站类型](../inbound/listeners/index.md#type)。可用 `/` 分隔多个类型。

可选值：`HTTP`、`HTTPS`、`SOCKS`、`SOCKS4`、`SOCKS5`、`SHADOWSOCKS`、`SNELL`、`VMESS`、`VLESS`、`REDIR`、`TPROXY`、`TROJAN`、`TUNNEL`、`TUN`、`TUIC`、`HYSTERIA2`、`ANYTLS`、`MIERU`、`SUDOKU`、`TRUSTTUNNEL`、`SHADOWQUIC`、`INNER`。其中 `SOCKS` 会同时匹配 `SOCKS4` 和 `SOCKS5`。

### IN-USER

匹配[入站](../inbound/listeners/index.md)认证使用的用户名，可用 `/` 分隔多个名称。

### IN-NAME

匹配[入站名称](../inbound/listeners/index.md#name)，可用 `/` 分隔多个。

### REMATCH-NAME

匹配 [`rematch`](../proxies/rematch.md) 出站写入的名称；区分大小写，可用 `/` 分隔多个值。

### PROCESS-PATH

用完整进程路径比较，不区分大小写。

### PROCESS-PATH-WILDCARD

用进程路径的通配符模式比较，不区分大小写：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-PATH-REGEX

用正则表达式匹配进程路径，默认不区分大小写。正则本身可以含有逗号，解析时把最后一个逗号之后的内容当作目标。

正则按 Rust `regex` 语义匹配；不支持 `.NET` 专有语法（例如 `(?n)`、`\cA`），这类模式会使配置加载失败。

### PROCESS-NAME

用进程名称比较，不区分大小写。在 Android 平台上可以匹配应用包名。

### PROCESS-NAME-WILDCARD

用进程名称的通配符模式比较，不区分大小写；在 Android 上同样可匹配包名。`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-NAME-REGEX

用正则表达式匹配进程名称，默认不区分大小写；Android 上同样可用于包名。正则中可以出现逗号，目标取最后一个逗号之后的字段。

正则按 Rust `regex` 语义匹配；不支持 `.NET` 专有语法（例如 `(?n)`、`\cA`），这类模式会使配置加载失败。

### UID

匹配 Linux 用户 ID。可写单个 ID、`起始-结束` 范围，或用 `/` 分隔多个 ID 与范围，例如 `1000-1999`。UID 为 `0` 时这条规则不会命中。

### NETWORK

匹配网络类型，值为 `tcp` 或 `udp`。

### DSCP

匹配 IP 报文的 DSCP 标记，取值为 0–63，可以写单个值、`起始-结束` 范围，或用 `/` 分隔的多个值与范围。只有 TProxy UDP 入站会从原始报文读取 DSCP；其他入站的该值为 0。

### URL-REGEX {#url-regex}

用正则表达式检查 HTTP 请求的完整 URL，只要在任意位置匹配成功就算命中；默认区分大小写，解析时只对 `\cX` 形式的控制字符转义做规范化。

条件里出现逗号时，需要用双引号把整个条件括起来，例如 `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`。

匹配依据来自 MITM 引擎读取到的请求。请求还没被读到时，这条规则处于未定状态：它不命中，但匹配流程会继续往后走；即使把它包在 `NOT` 里，未定也不会被当作命中。

### USER-AGENT {#user-agent}

对 HTTP 请求的 `User-Agent` 请求头使用通配符匹配，支持 `*` 和 `?`，区分大小写。

如果条件包含逗号，同样要用双引号把整个条件括起。

请求还未被 MITM 引擎读到时，它与 `URL-REGEX` 一样处于未定状态。通过 HTTP 代理的 `CONNECT` 方法建立的连接，在真正的请求被读到之前，会先用 `CONNECT` 请求自身的 `User-Agent` 来判断。

### SCRIPT {#script}

`SCRIPT,脚本名,目标` 会把是否命中的判断交给同名的 `rule` 脚本。

脚本可以声明在 `mitm.script` 中，也可以在模块的 `[Script]` 段里按 `<name> = type=rule,script-path=…` 的格式声明。运行时脚本读取 `$request`，并通过 `$done({matched})` 返回结果。

在同一条连接里，同一个脚本最多执行一次；当 MITM 引擎逐个路由请求时，则是每个请求最多执行一次。写在逻辑规则内部时写作 `SCRIPT,脚本名`，不写目标。

只有启用 `mitm` 时脚本才会运行；如果找不到对应声明，规则永远不命中。脚本不存在、抛出异常、执行超时或者返回的不是布尔值，同样视为不命中。

加上 `requires-resolve` 后，会先解析主机名，并把发现的全部地址通过 `dnsResult` 传给脚本，例如 `SCRIPT,ad-check,REJECT,requires-resolve`。

### RULE-SET

`RULE-SET` 引用命名规则集合；集合本身在 [rule-providers](../rule-providers/index.md) 中声明。

### 逻辑规则

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

其中 *payload1*、*payload2* 是完整的规则条件，包含规则类型与参数，例如 `DOMAIN,google.com`。逻辑规则可以彼此嵌套；`NOT` 只接受一条子规则，`MATCH` 与 `SUB-RULE` 则不能写进逻辑规则内部。

### SUB-RULE

转入对应的[子规则](sub-rule.md)继续匹配；括号里只能写一个条件。

### MATCH

无条件命中所有请求。


## 优先级

规则严格按列表顺序从上往下尝试，先命中的优先。

主规则中，只有目标为 `PASS`，或 UDP 请求命中的出站不支持 UDP 时，命中后才继续尝试后面的规则（子规则中 `PASS-RULE` 同理）；其余命中即终结匹配。

所有规则都未命中时，默认走 `DIRECT`。

## 内置策略 {#内置策略}

内置策略（`DIRECT`、`REJECT` 等）可以直接写成规则目标，完整行为见[预置出站](../proxies/built-in.md)。

## 附加参数

附加参数跟在目标后面，同样用逗号分隔。

### no-resolve

用于目标 IP 相关的规则（例如 `IP-CIDR`、`GEOIP`、`IP-ASN`、`RULE-SET`）。

默认情况下，这类规则会先解析域名以取得目标 IP；加上 `no-resolve` 后，不会为了本条规则发起解析。

如果前面的规则已经触发过解析并拿到了地址，带 `no-resolve` 的规则仍然会使用这个已知地址参与匹配。

### src

同样面向目标 IP 类规则。加上后改为比较来源 IP，而不是目标 IP，并且不会为了匹配去解析目标域名。

### extended-matching

可用于 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD` 四种规则。

匹配范围除了目标域名，还包括实际拨号时使用的名称以及从流量中嗅探出的名称；嗅探出 SNI 需要先开启嗅探功能。当 MITM 引擎逐个路由请求时，请求头里的 `Host` 也会参与匹配。只要其中任意一个名称命中即可。

### requires-resolve

用于 `SCRIPT` 规则：会先解析主机名，再把得到的全部地址交给脚本，详见 [SCRIPT](#script)。
