# 路由规则

规则写在 `rules` 列表中，每条的格式为 `类型,条件,目标[,附加参数]`，目标为节点、代理组或内置策略名。类型名不区分大小写。`MATCH` 没有条件，格式为 `MATCH,目标`。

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

规则按照从上到下的顺序匹配，列表顶部的规则优先级高于其底下的规则。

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

### DOMAIN-REGEX

域名正则表达式匹配。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### GEOSITE

匹配 GeoSite 数据中指定类别内的域名，如 `GEOSITE,youtube,PROXY`。

### IP-CIDR & IP-CIDR6

匹配目标 IP 地址范围。`IP-CIDR` 和 `IP-CIDR6` 效果相同，`IP-CIDR6` 只是一个别名；两者都接受 IPv4 与 IPv6 网段。

### IP-SUFFIX

匹配目标 IP 后缀范围。

### IP-ASN

匹配目标 IP 所属 ASN，依据 `ASN.mmdb`。该文件尚未加载时，此类规则不匹配。

### GEOIP

匹配目标 IP 所属国家代码，依据 mmdb 数据。代码前加 `!` 表示取反，如 `GEOIP,!CN,PROXY`；`GEOIP,LAN,DIRECT` 匹配局域网地址。

### SRC-GEOIP

匹配来源 IP 所属国家代码，同样支持 `!` 取反与 `LAN`。

### SRC-IP-ASN

匹配来源 IP 所属 ASN，依据 `ASN.mmdb`。该文件尚未加载时，此类规则不匹配。

### SRC-IP-CIDR

匹配来源 IP 地址范围。

### SRC-IP-SUFFIX

匹配来源 IP 后缀范围。

### DST-PORT

匹配请求目标端口。端口条件可以是单个端口、`起始-结束` 范围，或以 `/` 分隔的多个端口与范围，如 `80/443`、`1000-2000`。

### SRC-PORT

匹配请求来源端口，写法同 `DST-PORT`。

### IN-PORT

匹配[入站端口](../inbound/listeners/index.md#port)，写法同 `DST-PORT`。

### IN-TYPE

匹配[入站类型](../inbound/listeners/index.md#type)，可用 `/` 分隔多个类型。取值包括 `HTTP`、`HTTPS`、`SOCKS`、`SOCKS4`、`SOCKS5`、`SHADOWSOCKS`、`SNELL`、`VMESS`、`VLESS`、`REDIR`、`TPROXY`、`TROJAN`、`TUNNEL`、`TUN`、`TUIC`、`HYSTERIA2`、`ANYTLS`、`MIERU`、`SUDOKU`、`TRUSTTUNNEL`、`SHADOWQUIC`、`INNER`。

### IN-USER

匹配[入站](../inbound/listeners/index.md)用户名，支持使用 `/` 分隔多个用户名。

### IN-NAME

匹配[入站名称](../inbound/listeners/index.md#name)，支持使用 `/` 分隔多个名称。

### REMATCH-NAME

匹配 [`rematch`](../proxies/rematch.md) 出站写入的名称，区分大小写，支持使用 `/` 分隔多个名称。

### PROCESS-PATH

使用完整进程路径匹配。

### PROCESS-PATH-WILDCARD

使用进程路径通配符匹配，仅支持 `*` 和 `?` 通配符：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-PATH-REGEX

使用进程路径正则表达式匹配。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### PROCESS-NAME

使用进程名匹配，在 Android 平台可以匹配包名。

### PROCESS-NAME-WILDCARD

使用进程名称通配符匹配，仅支持 `*` 和 `?` 通配符，在 Android 平台可以匹配包名：`*` 匹配零个或多个字符，`?` 匹配一个字符。

### PROCESS-NAME-REGEX

使用进程名称正则表达式匹配，在 Android 平台可以匹配包名。正则中可以包含逗号，目标取最后一个逗号之后的内容。

### UID

匹配 Linux USER ID。可以是单个 ID、`起始-结束` 范围，或以 `/` 分隔的多个 ID 与范围，如 `1000-1999`。

### NETWORK

匹配 `tcp` 或者 `udp`。

### DSCP

匹配 DSCP 标记，取值为 0–63，可以是单个值、`起始-结束` 范围，或以 `/` 分隔的多个值与范围。DSCP 只在 TProxy UDP 入站时读到。

### URL-REGEX

对 HTTP 请求的完整 URL 做正则表达式匹配，在 URL 中任意位置找到匹配即命中。条件中包含逗号时，用双引号把整个条件括起来，如 `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`。

此规则依据 MITM 引擎读到的请求判断。请求尚未被读到时该规则处于未定状态：它不命中，继续匹配其后的规则；套在 `NOT` 内的未定结果也不会变成命中。

### USER-AGENT

对 HTTP 请求的 `User-Agent` 头做通配符匹配，仅支持 `*` 和 `?` 通配符，区分大小写。条件中包含逗号时，用双引号把整个条件括起来。

与 `URL-REGEX` 相同，请求尚未被 MITM 引擎读到时该规则处于未定状态，不命中并继续向下匹配，`NOT` 也不会把未定变成命中。经 HTTP 代理 `CONNECT` 建立的连接，在请求被读到之前按 `CONNECT` 请求的 `User-Agent` 判断。

### SCRIPT

`SCRIPT,脚本名,目标`：由名为该名称的 `rule` 脚本决定是否命中。脚本在 `mitm.script` 中声明，或由模块的 `[Script]` 以 `<name> = type=rule,script-path=…` 声明；脚本读取 `$request`，以 `$done({matched})` 回答。同一连接（或 MITM 引擎逐个路由的每个请求）内，同一脚本最多运行一次。

脚本只在 `mitm` 启用时运行。名称没有对应声明的脚本时，该规则加载时给出警告且永不命中；脚本缺失、抛错、超时或没有回答布尔值时同样不命中。附加参数 `requires-resolve` 表示先解析主机名，并把得到的全部地址作为 `dnsResult` 传给脚本。

### RULE-SET

引用规则集合，需配置 [rule-providers](../rule-providers/index.md)。

### AND & OR & NOT

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

*payload1*、*payload2* 为规则类型和其他 payload，如：`DOMAIN,google.com`。逻辑规则可以嵌套，`NOT` 内只能有一条规则；`MATCH` 与 `SUB-RULE` 不能出现在逻辑规则内。逻辑规则内的子规则可以带 `no-resolve`、`src` 附加参数，如 `AND,((IP-CIDR,10.0.0.0/8,no-resolve),(NETWORK,TCP)),DIRECT`。

逻辑规则，需要**注意括号**的使用。

### SUB-RULE

匹配至[子规则](../sub-rule.md)，括号内是一条条件，需要注意括号的使用。

### MATCH

匹配所有请求，无需条件。

## 内置策略

以下名称无需定义即可作为规则目标：`DIRECT`、`REJECT`、`REJECT-DROP`、`PASS`、`PASS-RULE`、`COMPATIBLE`、`GLOBAL`，以及 REJECT 变体 `REJECT-NO-DROP`、`REJECT-TINYGIF`、`REJECT-IMG`、`REJECT-DICT`、`REJECT-ARRAY`、`REJECT-200`、`REJECT-VIDEO`。

REJECT 变体按 `REJECT` 拒绝连接，并在连接的链中保留各自的名称。MITM 引擎读到的请求被某个变体命中时，按变体名称回答：如 `REJECT-TINYGIF` 回答一张 GIF，`REJECT-DICT` 回答 `{}`，`REJECT-DROP` 不作回答。

## 附加参数

附加参数写在目标之后，以逗号分隔。

### no-resolve

仅支持关于目标 IP 的规则（如 `IP-CIDR`、`GEOIP`、`IP-ASN`、`RULE-SET`）。

域名开始匹配关于目标 IP 的规则时，Concord 将触发 DNS 解析来检查域名的目标 IP 是否匹配规则，可以选择 `no-resolve` 选项以跳过 DNS 解析。

如在更早的匹配中触发了 DNS 解析，则依旧会匹配到添加了 `no-resolve` 选项的目标 IP 类规则。

### src

仅支持关于目标 IP 的规则。

将目标 IP 匹配转为来源 IP 匹配。

### extended-matching

仅用于 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD` 规则。

除连接的目标域名外，同时匹配连接拨号所用的名称、从流量中嗅探到的名称（SNI 需要开启嗅探），以及 MITM 引擎逐个路由的请求的 `Host` 头，任一命中即匹配。

### requires-resolve

仅用于 `SCRIPT` 规则，见上文 `SCRIPT` 一节。
