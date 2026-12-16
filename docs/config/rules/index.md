---
description: "Concord 路由规则：规则语法、匹配顺序、全部规则类型与修饰符、内置策略。"
---

# 路由规则

规则写在 `rules` 列表中，每条格式为 `类型,条件,目标[,附加参数]`。

目标为节点、代理组或[内置策略](#内置策略)名。类型名不区分大小写。`MATCH` 无条件，格式为 `MATCH,目标`。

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

## 优先级

规则按从上到下的顺序匹配，靠前的优先。

!!! warning ""
    如请求为 UDP，而命中的出站不支持 UDP，则会继续向下匹配。

### DOMAIN

匹配完整域名。

### DOMAIN-SUFFIX

匹配域名后缀。

例：`google.com` 匹配 `www.google.com`、`mail.google.com` 和 `google.com`，但不匹配 `content-google.com`。

### DOMAIN-KEYWORD

域名关键字匹配。

### DOMAIN-WILDCARD

通配符匹配，仅支持 `*` 和 `?` 通配符：`*` 匹配零个或多个字符，`?` 匹配一个字符。

这里的 `*` 可以跨 `.` 匹配，与规则集合 `domain` 条目中的通配不同。

### DOMAIN-REGEX

域名正则表达式匹配。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### GEOSITE

匹配 GeoSite 数据中指定类别内的域名，如 `GEOSITE,youtube,PROXY`。

类别前加 `!` 取反，如 `GEOSITE,!cn,PROXY`。类别后可加 `@属性`，只取带该属性的条目，如 `GEOSITE,google@ads,PROXY`；可连加多个属性。

### IP-CIDR & IP-CIDR6

匹配目标 IP 地址范围。`IP-CIDR6` 只是 `IP-CIDR` 的别名，两者都接受 IPv4 与 IPv6 网段。

### IP-SUFFIX

匹配目标 IP 后缀范围。

### IP-ASN

匹配目标 IP 所属 ASN，依据 `ASN.mmdb`，该文件尚未加载时不匹配。

### GEOIP

匹配目标 IP 所属国家代码，依据 mmdb 数据。代码前加 `!` 取反，如 `GEOIP,!CN,PROXY`；`LAN` 匹配局域网地址。

### SRC-GEOIP

匹配来源 IP 所属国家代码，同样支持 `!` 取反与 `LAN`。

### SRC-IP-ASN

匹配来源 IP 所属 ASN，依据 `ASN.mmdb`，该文件尚未加载时不匹配。

### SRC-IP-CIDR

匹配来源 IP 地址范围。

### SRC-IP-SUFFIX

匹配来源 IP 后缀范围。

### DST-PORT

匹配请求目标端口，可为单个端口、`起始-结束` 范围，或以 `/` 分隔的多个端口与范围，如 `80/443`、`1000-2000`。

### SRC-PORT

匹配请求来源端口，写法同 `DST-PORT`。

### IN-PORT

匹配[入站端口](../inbound/listeners/index.md#port)，写法同 `DST-PORT`。

### IN-TYPE

匹配[入站类型](../inbound/listeners/index.md#type)，可用 `/` 分隔多个类型。

可选值：`HTTP`、`HTTPS`、`SOCKS`、`SOCKS4`、`SOCKS5`、`SHADOWSOCKS`、`SNELL`、`VMESS`、`VLESS`、`REDIR`、`TPROXY`、`TROJAN`、`TUNNEL`、`TUN`、`TUIC`、`HYSTERIA2`、`ANYTLS`、`MIERU`、`SUDOKU`、`TRUSTTUNNEL`、`SHADOWQUIC`、`INNER`。其中 `SOCKS` 同时匹配 `SOCKS4` 与 `SOCKS5`。

### IN-USER

匹配[入站](../inbound/listeners/index.md)用户名，可用 `/` 分隔多个。

### IN-NAME

匹配[入站名称](../inbound/listeners/index.md#name)，可用 `/` 分隔多个。

### REMATCH-NAME

匹配 [`rematch`](../proxies/rematch.md) 出站写入的名称，区分大小写，可用 `/` 分隔多个。

### PROCESS-PATH

使用完整进程路径匹配，不区分大小写。

### PROCESS-PATH-WILDCARD

使用进程路径通配符匹配，不区分大小写。仅支持 `*` 和 `?` 通配符：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-PATH-REGEX

使用进程路径正则表达式匹配。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### PROCESS-NAME

使用进程名匹配，不区分大小写。在 Android 平台可以匹配包名。

### PROCESS-NAME-WILDCARD

使用进程名称通配符匹配，不区分大小写。在 Android 平台可以匹配包名。仅支持 `*` 和 `?` 通配符：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-NAME-REGEX

使用进程名称正则表达式匹配，在 Android 平台可以匹配包名。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### UID

匹配 Linux USER ID，可为单个 ID、`起始-结束` 范围，或以 `/` 分隔的多个 ID 与范围，如 `1000-1999`。UID 为 0 时不匹配。

### NETWORK

匹配 `tcp` 或者 `udp`。

### DSCP

匹配 DSCP 标记，取值 0–63，可为单个值、`起始-结束` 范围，或以 `/` 分隔的多个值与范围。DSCP 只在 TProxy UDP 入站时读到。

### <span class="concord-new-field">URL-REGEX</span> <span class="concord-new-badge">✦ Concord 引入</span> {#url-regex}

对 HTTP 请求的完整 URL 做正则匹配，任意位置命中即匹配。

条件含逗号时用双引号括起整个条件，如 `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`。

依据 MITM 引擎读到的请求判断。请求尚未读到时为未定状态：不命中，继续向下匹配；套在 `NOT` 内也不会变成命中。

### <span class="concord-new-field">USER-AGENT</span> <span class="concord-new-badge">✦ Concord 引入</span> {#user-agent}

对 HTTP 请求的 `User-Agent` 头做通配符匹配，仅支持 `*` 和 `?`，区分大小写。

条件含逗号时用双引号括起整个条件。

请求尚未被 MITM 引擎读到时同 `URL-REGEX` 为未定状态。经 HTTP 代理 `CONNECT` 建立的连接，在请求读到前按 `CONNECT` 请求的 `User-Agent` 判断。

### <span class="concord-new-field">SCRIPT</span> <span class="concord-new-badge">✦ Concord 引入</span> {#script}

`SCRIPT,脚本名,目标`，由同名 `rule` 脚本决定是否命中。

脚本在 `mitm.script` 中声明，或由模块的 `[Script]` 以 `<name> = type=rule,script-path=…` 声明。脚本读取 `$request`，以 `$done({matched})` 回答。

同一连接内同一脚本最多运行一次；MITM 引擎逐个路由请求时，每个请求内最多运行一次。逻辑规则内写 `SCRIPT,脚本名`，不带目标。

脚本只在 `mitm` 启用时运行。无对应声明时加载给出警告，且永不命中。脚本缺失、抛错、超时或未回答布尔值时同样不命中。

附加参数 `requires-resolve` 表示先解析主机名，并把全部地址作为 `dnsResult` 传给脚本，如 `SCRIPT,ad-check,REJECT,requires-resolve`。

### RULE-SET

引用规则集合，需配置 [rule-providers](../rule-providers/index.md)。

### AND & OR & NOT

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

*payload1*、*payload2* 为规则类型和其他 payload，如 `DOMAIN,google.com`。逻辑规则可嵌套，`NOT` 内只能有一条；`MATCH` 与 `SUB-RULE` 不能出现在逻辑规则内。子规则可带 `no-resolve`、`src` 附加参数，如 `AND,((IP-CIDR,10.0.0.0/8,no-resolve),(NETWORK,TCP)),DIRECT`。

需要**注意括号**的使用。

### SUB-RULE

匹配至[子规则](../sub-rule.md)，括号内是一条条件，需要注意括号的使用。

### MATCH

匹配所有请求，无需条件。

## 内置策略 {#内置策略}

以下名称无需定义即可作规则目标，见[预置出站](../proxies/built-in.md)：`DIRECT`、`REJECT`、`REJECT-DROP`、`PASS`、`PASS-RULE`、`COMPATIBLE`、`GLOBAL`，以及 REJECT 变体 `REJECT-NO-DROP`、`REJECT-TINYGIF`、`REJECT-IMG`、`REJECT-DICT`、`REJECT-ARRAY`、`REJECT-200`、`REJECT-VIDEO`。启用 `mesh.tailscale` 后还有 `TAILSCALE`。

`PASS` 命中后跳过本条规则，继续向下匹配；在子规则中命中则跳出子规则。`PASS-RULE` 在子规则中命中时只跳过本条，继续匹配子规则内的后续规则；在主规则中命中时按 `REJECT` 处理。

REJECT 变体按 `REJECT` 拒绝连接，链中保留各自名称。`REJECT-DROP` 不属于上述变体，连接静默挂起 60 秒后才结束，链中同样保留其名称。

MITM 引擎读到的请求被命中时：

- `REJECT` 与 `REJECT-NO-DROP` 回答 404 空响应；
- `REJECT-TINYGIF` / `REJECT-IMG` 回答一张 GIF；
- `REJECT-DICT` 回答 `{}`，`REJECT-ARRAY` 回答 `[]`；
- `REJECT-200` / `REJECT-VIDEO` 回答 200 空响应；
- `REJECT-DROP` 不作回答。

## 附加参数

附加参数写在目标之后，以逗号分隔。

### no-resolve

仅支持关于目标 IP 的规则（如 `IP-CIDR`、`GEOIP`、`IP-ASN`、`RULE-SET`）。

匹配目标 IP 类规则时将触发 DNS 解析，检查域名目标 IP 是否匹配；`no-resolve` 跳过解析。

更早的匹配已触发解析时，仍会匹配带 `no-resolve` 的目标 IP 类规则。

### src

仅支持关于目标 IP 的规则。

将目标 IP 匹配转为来源 IP 匹配。

### extended-matching

仅用于 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD` 规则。

除目标域名外，同时匹配拨号所用名称与嗅探到的名称（SNI 需开启嗅探）。MITM 引擎逐个路由请求时，还匹配请求的 `Host` 头。任一命中即匹配。

### requires-resolve

仅用于 `SCRIPT` 规则，见上文 `SCRIPT` 一节。
