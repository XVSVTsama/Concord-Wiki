# <span class="concord-new-title">`[Rule]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule}

每行形式为 `类型,载荷,策略[,选项…]`，排在配置自身规则之前。

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

行尾空格后的 `//`、`#`、`;` 为注释。
双引号括起的载荷可含逗号。类型与选项不区分大小写。

类型为 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、
`DOMAIN-REGEX`、`IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR`、
`DEST-PORT`、`DST-PORT`、`SRC-PORT`、`IN-PORT`、`PROCESS-NAME`、
`PROCESS-PATH`、`GEOIP`、`IP-ASN`、`GEOSITE`、`NETWORK`、`PROTOCOL`、
`URL-REGEX`、`USER-AGENT`、`SCRIPT`、`RULE-SET`、`DOMAIN-SET`、
`AND`、`OR`、`NOT`。

载荷随类型而定：

- `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD`、
  `DOMAIN-REGEX` 的载荷依次为域名、后缀、关键词、通配模式或正则。
- `IP-CIDR`、`IP-CIDR6`、`SRC-IP`、`SRC-IP-CIDR` 的载荷为地址或
  CIDR，前缀长度可省。
- `PROCESS-NAME`、`PROCESS-PATH` 的载荷为进程名或路径；`GEOIP`、
  `IP-ASN`、`GEOSITE` 的载荷为国家代码、ASN 号或 geosite 名。
- `NETWORK`、`PROTOCOL` 的载荷为 `TCP` 或 `UDP`；`URL-REGEX`、
  `USER-AGENT` 的载荷为 URL 正则或 User-Agent 模式。
- `SCRIPT` 载荷为 `rule` 脚本名；规则集与逻辑类载荷如下。

端口形式为单值（`443`）、范围（`80-90`）、多值（`80/443`），
或比较（`>=8000`、`>8000`、`<=8000`、`<8000`，`=>`、`=<` 同义）。

逻辑规则把子规则括起来：
`AND,((类型,载荷),(类型,载荷)),策略`，`NOT` 只取一个子规则。
逻辑规则内 `PROTOCOL,QUIC` 与 `PROTOCOL,UDP` 命中相同流量。

策略：

| 策略 | 说明 |
|---|---|
| `DIRECT` | 直连 |
| `REJECT`、`REJECT-NO-DROP` | 拒绝 |
| `REJECT-DROP` | 拒绝，静默丢弃 |
| `REJECT-TINYGIF`、`REJECT-IMG` | 拒绝；MITM 的 HTTP 请求以极小 GIF 应答 |
| `REJECT-DICT`、`REJECT-ARRAY` | 拒绝；MITM 的 HTTP 请求以 `{}`、`[]` 应答 |
| `REJECT-200`、`REJECT-VIDEO` | 拒绝；MITM 的 HTTP 请求以 200 空响应应答 |
| 其他名字 | 最终出站为 `module-policy` 中对应的配置出站；无对应项时为同名出站 |

无策略时最终策略为 `DIRECT`，选项可直接跟在载荷之后。

选项位于策略之后：

| 选项 | 说明 |
|---|---|
| `no-resolve` | 命中时不触发 DNS 解析 |
| `extended-matching` | 域名同时匹配 SNI 与 Host 头 |
| `requires-resolve` | 脚本可读解析出的地址 |
| `update-interval=<秒>` | URL 规则集的更新间隔 |

`no-resolve` 适用于 `IP-CIDR`、`IP-CIDR6`、`GEOIP`、`IP-ASN`
与规则集；`requires-resolve` 适用于 `SCRIPT` 规则；
`update-interval=<秒>` 适用于 URL 规则集。

`RULE-SET` 的载荷写法如下；`DOMAIN-SET` 的文件是一行一域名：

| 载荷写法 | 说明 |
|---|---|
| URL | 远程规则集 |
| `LAN`、`SYSTEM` | 内建集 |
| `[Ruleset <名称>]` 的名称 | 本模块声明的内联集 |
| 相对路径 | `attachments` 给出的文件 |

URL 规则集可带 `update-interval=<秒>` 选项：
负数时不更新；省略时更新间隔为宿主缺省。
行首写 URL 时，该行同样为规则集规则，策略跟在 URL 之后。

## `[Ruleset <名称>]` {#ruleset}

每行一条无策略规则，类型同 `[Rule]`。

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

引用形式是 `RULE-SET,<名称>,<策略>`，集内规则的 `no-resolve` 仍生效。
同名段在多个模块中出现时，最终为一个集，包含各模块的行。

## `[IP Rewrite]` {#ip-rewrite}

每行形式为 `地址[/前缀] = 动作`，前缀长度可省。

```text
[IP Rewrite]
10.0.0.0/8 = reject
```

| 动作 | 说明 |
|---|---|
| `reject` | 拒绝 |
| `drop` | 静默丢弃 |
