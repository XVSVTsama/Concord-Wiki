# HTTP 与逻辑规则

### <span class="concord-new-field">URL-REGEX</span> <span class="concord-new-badge">✦ Concord 引入</span> {#url-regex}

对 HTTP 请求的完整 URL 做正则匹配，任意位置命中即匹配，默认区分大小写。仅对 `\cX` 形式的大小写控制转义进行规范化。

条件含逗号时用双引号括起整个条件，如 `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`。

依据 MITM 引擎读到的请求判断。请求尚未读到时为未定状态：不命中，继续向下匹配；套在 `NOT` 内也不会变成命中。

### <span class="concord-new-field">USER-AGENT</span> <span class="concord-new-badge">✦ Concord 引入</span> {#user-agent}

对 HTTP 请求的 `User-Agent` 头做通配符匹配，通配符为 `*` 和 `?`，区分大小写。

条件含逗号时用双引号括起整个条件。

请求尚未被 MITM 引擎读到时同 `URL-REGEX` 为未定状态。经 HTTP 代理 `CONNECT` 建立的连接，在请求读到前按 `CONNECT` 请求的 `User-Agent` 判断。

### <span class="concord-new-field">SCRIPT</span> <span class="concord-new-badge">✦ Concord 引入</span> {#script}

`SCRIPT,脚本名,目标`，由同名 `rule` 脚本决定是否命中。

脚本在 `mitm.script` 中声明，或由模块的 `[Script]` 以 `<name> = type=rule,script-path=…` 声明。脚本读取 `$request`，以 `$done({matched})` 回答。

同一连接内同一脚本最多运行一次；MITM 引擎逐个路由请求时，每个请求内最多运行一次。逻辑规则内写 `SCRIPT,脚本名`，不带目标。

脚本只在 `mitm` 启用时运行。无对应声明时永不命中。脚本缺失、抛错、超时或未回答布尔值时同样不命中。

附加参数 `requires-resolve` 表示先解析主机名，并把全部地址作为 `dnsResult` 传给脚本，如 `SCRIPT,ad-check,REJECT,requires-resolve`。

### AND & OR & NOT

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

*payload1*、*payload2* 为规则类型和其他 payload，如 `DOMAIN,google.com`。逻辑规则可嵌套，`NOT` 内只能有一条；`MATCH` 与 `SUB-RULE` 不能出现在逻辑规则内。

### SUB-RULE

匹配至[子规则](../sub-rule.md)，括号内是一条条件。

### MATCH

匹配所有请求，无需条件。
