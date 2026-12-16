---
description: "Concord MITM Stash 覆写（.stoverride）：顶层键、arguments、http、cron、rules、dns 与 hosts 说明。"
---

# <span class="concord-new-title">Stash 覆写（.stoverride）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#stash}

Stash 覆写是 YAML 文档。同一份 YAML 可含要解密的主机、URL 与
头部/正文重写、脚本、规则、DNS 与 hosts，并可含 `arguments`
参数声明；参数值在启用时选定。

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

上例含 `select` 参数 `region`（`default` 为 `HK`）、`mitm`
主机 `*.example.com`、`url-rewrite` 的 `reject`、挂在 API
响应上的 `clean` 脚本与一条 `REJECT` 规则。`clean` 的
`require-body` 为 `true`，脚本本体由
`script-providers.clean.url` 给出。

无段头行、顶层含有 `http`、`script-providers`、`cron`、
`rules`、`tiles`、`dns`、`hosts` 之一的文件，生效为
Stash 覆写。

## 顶层键 {#top-level}

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `arguments` | 映射 | 空 | 参数声明，见 [`arguments`](#arguments) |
| `http` | 映射 | 空 | 主机、重写、mock 与脚本，见 [`http`](#http) |
| `cron` | 映射 | 空 | 定时脚本，见 [`cron`](#cron) |
| `rules` | 列表 | 空 | 规则行，见 [`rules`](#rules) |
| `rule-providers` | 映射 | 空 | 规则集声明，见 [`rule-providers`](#rule-providers) |
| `script-providers` | 映射 | 空 | 脚本来源，见 [`script-providers`](#script-providers) |
| `dns` | 映射 | 空 | DNS 列表，见 [`dns`](#dns) |
| `hosts` | 映射 | 空 | 域名解析，见 [`hosts`](#hosts) |

## arguments {#arguments}

`arguments` 是参数名到声明的映射，参数值在启用时选定：

```yaml
arguments:
  region:
    type: select
    title: Region
    default: HK
    options:
      - value: HK
        label: Hong Kong
      - JP
  retries:
    type: input
    value-type: integer
    default: 3
  verbose:
    type: switch
```

上例含 `select`、`input` 与 `switch` 三种 `type`。

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | 控件形态 |
| `title` | 字符串 | 空 | 标题 |
| `description` | 字符串 | 空 | 说明 |
| `default` | 任意标量 | 空；`switch` 为 `false` | 未给值时的缺省值 |
| `options` | 列表 | 空 | `select` 的选项 |
| `value-type` | `integer` | — | 写 `integer` 时参数值为数字 |

- `options` 每项写成 `{value, label}` 或直接写值；
  `{value, label}` 中的 `value` 为选项值。
- 选项全为整数时，参数值为数字。

### ${args.<名>} 填充 {#args-fill}

`${args.<名>}` 引用处最终为选定值；未选定时为声明的
`default`：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

| 写法 | 说明 |
|---|---|
| 整串只有一个引用，如 `timeout: "${args.retries}"` | 最终值保留参数类型：`switch` 为布尔，数字参数为数字，其余为字符串 |
| 串内引用，如 `https://${args.region}.example.com/` | 该处为值的文本 |
| `${args.<名>\|json}` | 该处为该值的 JSON 写法 |
| `$${args.<名>}` | 最终为字面文本 |
| 未声明的引用 | 最终仍为该引用文本 |

## YAML 锚点与合并键 {#yaml-anchors}

别名（`*名`）处最终为锚点（`&名`）处的内容；合并键
（`<<`）把被合并映射的键带入当前映射：

```yaml
http:
  script:
    - &clean
      name: clean
      type: response
      match: ^https://api\.example\.com/
    - <<: *clean
      name: clean-copy
```

上例第二项最终为 `name: clean-copy`、`type: response` 与
锚点项的 `match`。合并键的值是映射或映射列表；最终同名键
取显式写的值，值为映射列表时取靠前映射的值。

## http {#http}

`http` 下各键的值是列表，每项一条。

### mitm {#http-mitm}

每项写一个要解密的主机。不写端口时按 443：

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
```

| 写法 | 说明 |
|---|---|
| `*.example.com` | 不带端口按 443 |
| `*.example.com:*` | 全部端口 |
| `*.example.com:8443` | 只解密该端口 |

### force-http-engine {#http-force-http-engine}

每项写一个主机，写法同 Surge `[General]` 的
`force-http-engine-hosts`。命中的明文 HTTP 过 HTTP 引擎，
TLS 不解密：

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

### url-rewrite {#http-url-rewrite}

别名 `rewrite` 与 `url-rewrite` 相同：

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

每项写成 `<URL 正则> [<替换>] <类型>`，
三段都以空格分隔、本身不含空格。

| 类型 | 替换 | 说明 |
|---|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 可省，或写 `-` | 直接拒绝应答，五种应答形态不同 |
| `302`、`307` | 必填 | 重定向到替换给的目标 |
| `transparent`、`header` | 必填 | 以替换改写 URL 后转发 |

### header-rewrite {#http-header-rewrite}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

每项写成 `<URL 正则> <阶段>-<动作> <头名> [值]`，
阶段写 `request` 或 `response`。

| 动作 | 值 | 说明 |
|---|---|---|
| `add` | 行尾余下文本，可含空格 | 加一个头 |
| `del` | 不写 | 删该头 |
| `replace` | 行尾余下文本，可含空格 | 换该头的值 |
| `replace-regex` | `<正则> <替换>` | 对该头的值做正则替换；替换可含空格 |

### body-rewrite {#http-body-rewrite}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

每项写成 `<URL 正则> <阶段>-<动作> …`，
阶段写 `request` 或 `response`。

| 动作 | 参数 | 说明 |
|---|---|---|
| `replace-regex` | 正则与替换成对 | 对正文做正则替换；每对都不含空格 |
| `jq` | jq 表达式 | 对正文跑 jq，表达式取行尾余下文本 |
| `json-add` | 键路径与值成对 | 只写缺失或为 `null` 的路径 |
| `json-replace` | 键路径与值成对 | 只动既非 `null` 也非 `false` 的路径 |
| `json-del` | 键路径 | 只删既非 `null` 也非 `false` 的路径 |

键路径同 Loon：`data.ads[0].id`，可带 `$` 或 `$.` 前缀。
`json-add`、`json-replace` 写入的值：写成 JSON 时为该
JSON 值，不是 JSON 时为该字符串。

### mock {#http-mock}

每项是一个映射：

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `match` | URL 正则 | 必填 | 命中的请求 |
| `text` | 字符串 | 空 | 应答正文 |
| `base64` | 字符串 | — | 应答正文的 base64 |
| `status-code` | 整数 | `200` | 应答状态码 |
| `headers` | 映射 | 空 | 头名到值或值列表 |

- `text` 的缺省 `Content-Type` 为 `text/plain; charset=utf-8`；
  `base64` 的缺省 `Content-Type` 为 `application/octet-stream`。
  两者都给时正文为 `base64` 的内容；都不写时正文为空。
- `headers` 里有 `Content-Type` 时，最终 `Content-Type` 为其值。

### script {#http-script}

每项是一个映射，`name` 对应
[`script-providers`](#script-providers) 中同名项的脚本本体：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `name` | 字符串 | 必填 | 脚本名，也是 `script-providers` 的键 |
| `type` | `request` / `response` | 必填 | 阶段 |
| `match` | URL 正则 | 必填 | 命中的请求 |
| `require-body` | 布尔 | `false` | 写 `true` 时等完整正文 |
| `binary-mode` | 布尔 | `false` | 写 `true` 时正文按二进制交给脚本 |
| `max-size` | 整数 | `0` | 正文大小上限 |
| `timeout` | 数字（秒） | 不设 | 脚本超时 |
| `argument` | 字符串 | 空 | 传给脚本的参数 |

## cron {#cron}

`cron.script` 每项的写法同 [`http.script`](#http-script)，
触发条件为 cron 表达式：

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

| 名称 | 说明 |
|---|---|
| `cron` | cron 表达式，必填 |

## script-providers {#script-providers}

`script-providers` 按脚本名给出脚本本体。键与
`http.script`、`cron.script` 的 `name` 对应：

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `url` | 字符串 | — | 脚本 URL |
| `path` | 字符串 | — | 脚本路径 |
| `payload` | 字符串 | — | 脚本全文 |

三者都给时最终生效的是 `url` 的脚本；不给 `url` 时为
`path` 的脚本；`url`、`path` 都不给时为 `payload`。

## rules {#rules}

`rules` 每项一行规则，语法同 Surge 的 `[Rule]`。
引用 `rule-providers` 声明的规则集时，写
`RULE-SET,<名>,<策略>`：

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

`rule-providers` 按名声明规则集，供 [`rules`](#rules) 引用。
规则集内容或内联写，或由 URL 给出：

```yaml
rule-providers:
  extra:
    behavior: domain
    type: inline
    payload:
      - ads.example.com
      - tracker.example.net
  remote:
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
    interval: 86400
```

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | 必填 | 规则集内容形态 |
| `format` | `yaml` / `text` / `mrs` | `yaml` | 内容格式 |
| `type` | `inline` / `http` | `http` | 来源 |
| `payload` | 列表 | — | `type: inline` 时的内容，见下 |
| `url` | 字符串 | — | `type: http` 或省略 `type` 时必填 |
| `interval` | 整数（秒） | — | 更新间隔 |

`type: inline` 时，`payload` 每项随 `behavior` 为：

| `behavior` | 每项 |
|---|---|
| `domain` | 一个域名 |
| `ipcidr` | 一个 CIDR |
| `classical` | 一条无策略规则 |

## dns {#dns}

`dns` 含 DNS 服务器、fake-ip 过滤与域名对应的服务器：

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `nameserver` | 服务器列表或单值 | 空 | DNS 服务器 |
| `default-nameserver` | 服务器列表或单值 | 空 | 默认 DNS 服务器 |
| `fake-ip-filter` | 列表或单值 | 空 | fake-ip 过滤列表 |
| `nameserver-policy` | 映射 | 空 | 域名到服务器或服务器列表 |

服务器写法同 Surge 的 `[General]`：IP（可带端口，IPv6 用方括号）、
`system` / `syslib`，或 `udp`、`tcp`、`tls`、`https`、`http`、
`quic`、`system`、`dhcp`、`rcode` 方案的 URL。

三个列表键（`nameserver`、`default-nameserver`、`fake-ip-filter`）
的最终顺序：默认本列表在前、配置对应列表在后；键行尾注释
标记 `#!append` 时配置对应列表在前、本列表在后；
`#!replace` 时最终只有本列表。上例的 `nameserver` 排在
配置的 `nameserver` 之后。

## hosts {#hosts}

`hosts` 是域名到解析目标的映射，值写单个目标或目标列表：

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

| 值 | 说明 |
|---|---|
| IP 或别名域名，可写列表 | 该域名解析到这些目标 |
| `server:<DNS 服务器>` | 该域名的 `nameserver-policy`，服务器写法同 `dns` |
| `script:<脚本名>` | 由该 `dns` 脚本解析 |
