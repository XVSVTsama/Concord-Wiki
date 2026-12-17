---
description: "Concord 路由规则：规则、匹配顺序、全部规则类型与修饰符、内置策略。"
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

如请求为 UDP，而命中的出站不支持 UDP，则会继续向下匹配。

没有规则命中时，默认使用 `DIRECT`。


- [域名与 IP 规则](./domain-ip.md)
- [入站与进程规则](./inbound-process.md)
- [HTTP 与逻辑规则](./http-logic.md)

### RULE-SET

引用规则集合，需配置 [rule-providers](../rule-providers/index.md)。


## 内置策略 {#内置策略}

以下名称无需定义即可作规则目标，见[预置出站](../proxies/built-in.md)：`DIRECT`、`REJECT`、`REJECT-DROP`、`PASS`、`PASS-RULE`、`COMPATIBLE`、`GLOBAL`，以及 REJECT 变体。启用 `mesh.tailscale` 后还有 `TAILSCALE`。

`PASS` 命中后跳过本条规则，继续向下匹配；在子规则中命中则跳出子规则。`PASS-RULE` 在子规则中命中时只跳过本条，继续匹配子规则内的后续规则；在主规则中命中时按 `REJECT` 处理。

REJECT 变体按 `REJECT` 拒绝连接，链中保留各自名称；下述应答只在 MITM 逐请求路由时给出，普通连接直接 EOF。`REJECT-DROP` 不属于上述变体：普通 TCP 连接静默挂起 60 秒后才结束，MITM 逐请求路由时直接 Drop，链中同样保留其名称。

#### REJECT / REJECT-NO-DROP

MITM 逐请求路由时，`REJECT` 与 `REJECT-NO-DROP` 回答 404 空响应。

#### REJECT-TINYGIF / REJECT-IMG

MITM 逐请求路由时，`REJECT-TINYGIF` / `REJECT-IMG` 回答一张 GIF。

#### REJECT-DICT / REJECT-ARRAY

MITM 逐请求路由时，`REJECT-DICT` 回答 `{}`，`REJECT-ARRAY` 回答 `[]`。

#### REJECT-200 / REJECT-VIDEO

MITM 逐请求路由时，`REJECT-200` / `REJECT-VIDEO` 回答 200 空响应。

#### REJECT-DROP

`REJECT-DROP` 不作回答：普通 TCP 连接静默挂起 60 秒，MITM 逐请求路由时直接 Drop。

## 附加参数

附加参数写在目标之后，以逗号分隔。

### no-resolve

适用于目标 IP 规则（如 `IP-CIDR`、`GEOIP`、`IP-ASN`、`RULE-SET`）。

匹配目标 IP 类规则时将触发 DNS 解析，检查域名目标 IP 是否匹配；`no-resolve` 跳过解析。

更早的匹配已触发解析时，仍会匹配带 `no-resolve` 的目标 IP 类规则。

### src

适用于目标 IP 规则。

将目标 IP 匹配转为来源 IP 匹配。

### extended-matching

适用于 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD` 规则。

除目标域名外，同时匹配拨号所用名称与嗅探到的名称（SNI 需开启嗅探）。MITM 引擎逐个路由请求时，还匹配请求的 `Host` 头。任一命中即匹配。

### requires-resolve

适用于 `SCRIPT` 规则，见 [SCRIPT](./http-logic.md#script)。
