---
description: "Concord MITM Stash 覆写（.stoverride）：顶层键、arguments、http、cron、rules、dns 与 hosts 说明。"
---

# <span class="concord-new-title">Stash 覆写（.stoverride）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#stash}

Stash 覆写是一份 YAML。没有段头行、且顶层含 `http`、
`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts`
之一时，按 Stash 覆写读；否则不按本页读。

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

## 顶层键 {#top-level}

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `name` | 字符串 | 空 | 展示名 |
| `desc` | 字符串 | 空 | 展示说明 |
| `icon` | 字符串 | 空 | 展示图标 |
| `category` | 字符串 | 空 | 展示分类 |
| `author` | 字符串 | 空 | 展示作者 |
| `homepage` | 字符串 | 空 | 展示主页 |
| `openUrl`、`manual`、`date`、`version` | — | — | 不保存 |
| `arguments-version` | — | — | 无效果 |
| `arguments` | 映射 | 空 | 参数声明，见下节 |
| `http` | 映射 | 空 | 主机、重写、mock 与脚本，见 `http` 节 |
| `cron` | 映射 | 空 | 定时脚本，见 `cron` 节 |
| `rules` | 列表 | 空 | 规则行，见 `rules` 节 |
| `rule-providers` | 映射 | 空 | 规则集声明，见 `rule-providers` 节 |
| `script-providers` | 映射 | 空 | 脚本来源，见 `script-providers` 节 |
| `dns` | 映射 | 空 | DNS 列表，见 `dns` 节 |
| `hosts` | 映射 | 空 | 域名解析，见 `hosts` 节 |
| `proxies`、`proxy-groups`、`proxy-providers` | — | — | 不生效：节点不由覆写改 |
| `tiles` | — | — | 不生效 |
| 未列出的顶层键 | — | — | 不生效 |

展示键的值去掉首尾空白后保存，空值不保存；
展示键里不填 `${args.<名>}` 引用。

## arguments {#arguments}

`arguments` 是参数名到声明的映射。声明不是映射的参数跳过。

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | 控件形态；写其他值或不写都按 `input` 读 |
| `title` | 字符串 | 空 | 展示名 |
| `description` | 字符串 | 空 | 展示说明 |
| `default` | 任意标量 | 空；`switch` 为 `false` | 用户未给值时的缺省值 |
| `options` | 列表 | 空 | `select` 的选项；每项写 `{value, label}` 或直接写值，只取 `value`，`label` 不保存 |
| `value-type` | `integer` | — | 写 `integer` 时参数按数字读 |

选项全为整数时，参数也按数字读。`switch` 无 `default` 时缺省 `false`；
`input`、`select` 无 `default` 时缺省为空。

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

### ${args.<名>} 填充 {#args-fill}

除展示键外，所有值中的 `${args.<名>}` 在读前填入用户给的值
或声明的缺省值。映射的键不填；`arguments` 声明里写引用不生效。

| 写法 | 说明 |
|---|---|
| 整串只有一个引用，如 `timeout: "${args.retries}"` | 保留参数类型：`switch` 填布尔，数字参数填数字，其余填字符串 |
| 串内引用，如 `https://${args.region}.example.com/` | 按文本填入 |
| `${args.<名>\|json}` | 填该值的 JSON 写法 |
| `$${args.<名>}` | 字面文本，不填充 |
| 未声明的引用 | 原样保留 |

## YAML 锚点与合并键 {#yaml-anchors}

锚点（`&名`）、别名（`*名`）与合并键（`<<`）按 YAML 展开后再读。
合并键的值是映射或映射列表；同名键以显式写的为准，
列表合并时靠前的映射优先。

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

引用未定义的锚点、显式键重复、或合并键的值不是映射时，
整份文档不按 Stash 覆写读。

## http {#http}

`http` 下各键的值是列表，每项一条。值不是列表的键不生效；
其中 `ca`、`ca-passphrase` 由宿主管理不读。
未列出的列表键，每项都不生效。

### mitm {#http-mitm}

每项一个要解密的主机。

| 写法 | 说明 |
|---|---|
| `*.example.com` | 不带端口按 443 |
| `*.example.com:*` | 全部端口 |
| `*.example.com:8443` | 只解密该端口 |

### force-http-engine {#http-force-http-engine}

每项一个主机，同 Surge `[General]` 的 `force-http-engine-hosts`：
命中的明文 HTTP 过 HTTP 引擎，TLS 不解密。

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
  force-http-engine:
    - "plain.example.net"
```

### url-rewrite {#http-url-rewrite}

别名 `rewrite` 同效。每项 `<URL 正则> [<替换>] <类型>`，
三段都以空格分隔、不含空格。

| 类型 | 替换 | 说明 |
|---|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 可省，或写 `-` | 直接拒绝应答，五种应答形态不同；写了替换也丢弃 |
| `302`、`307` | 必填 | 重定向到替换给的目标 |
| `transparent`、`header` | 必填 | 以替换改写 URL 后转发 |

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

未列出的类型整项不生效。

### header-rewrite {#http-header-rewrite}

每项 `<URL 正则> <阶段>-<动作> <头名> [值]`。
阶段写 `request` 或 `response`。

| 动作 | 值 | 说明 |
|---|---|---|
| `add` | 行尾余下文本，可含空格 | 加一个头 |
| `del` | 不写 | 删该头 |
| `replace` | 行尾余下文本，可含空格 | 换该头的值 |
| `replace-regex` | `<正则> <替换>` | 对该头的值做正则替换；替换可含空格 |

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

### body-rewrite {#http-body-rewrite}

每项 `<URL 正则> <阶段>-<动作> …`，阶段写 `request` 或 `response`。

| 动作 | 参数 | 说明 |
|---|---|---|
| `replace-regex` | 正则与替换成对 | 对正文做正则替换；每对都不含空格 |
| `jq` | jq 表达式 | 对正文跑 jq，表达式取行尾余下文本 |
| `json-add` | 键路径与值成对 | 只写缺失或为 `null` 的路径 |
| `json-replace` | 键路径与值成对 | 只动既非 `null` 也非 `false` 的路径 |
| `json-del` | 键路径 | 只删既非 `null` 也非 `false` 的路径 |

键路径同 Loon：`data.ads[0].id`，可带 `$` 或 `$.` 前缀。
`json-add`、`json-replace` 的值按 JSON 读，读不成 JSON 时按字符串。

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

### mock {#http-mock}

每项是映射，以本地数据直接应答。

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `match` | URL 正则 | 必填 | 命中的请求；不写整项不生效 |
| `text` | 字符串 | 空 | 应答正文；缺省 `Content-Type` 为 `text/plain; charset=utf-8` |
| `base64` | 字符串 | — | 应答正文的 base64；与 `text` 都给时取 `base64`，缺省 `Content-Type` 为 `application/octet-stream`；解码失败整项不生效 |
| `status-code` | 整数 | `200` | 应答状态码；写不出合法状态码整项不生效 |
| `headers` | 映射 | 空 | 头名到值或值列表；同名覆盖缺省 `Content-Type` |

`text` 与 `base64` 都不写时，正文为空。

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

### script {#http-script}

每项是映射。脚本本体按 `name` 到 `script-providers` 里找，
找不到整项不生效。

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `name` | 字符串 | 必填 | 脚本名，也是 `script-providers` 的键 |
| `type` | `request` / `response` | 必填 | 阶段；写其他值整项不生效 |
| `match` | URL 正则 | 必填 | 命中的请求；不写整项不生效 |
| `require-body` | 布尔 | `false` | 写 `true` 时等完整正文 |
| `binary-mode` | 布尔 | `false` | 写 `true` 时正文按二进制交给脚本 |
| `max-size` | 整数 | `0` | 正文大小上限；写不出整数按 `0` |
| `timeout` | 数字（秒） | 不设 | 脚本超时；非正数不读 |
| `argument` | 字符串 | 空 | 传给脚本的参数 |

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

## cron {#cron}

`cron` 只读 `script` 列表，其余键不生效；`script` 不是列表时不生效。
每项同 `http.script`，差别只有三处：

| 名称 | 说明 |
|---|---|
| `cron` | cron 表达式，必填；不写整项不生效 |
| `type` | 不读 |
| `match` | 不读 |

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

## script-providers {#script-providers}

按脚本名给来源，键与 `http.script`、`cron.script` 的 `name` 对应。

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `url` | 字符串 | — | 脚本 URL |
| `path` | 字符串 | — | 脚本路径；与 `url` 都给时取 `url` |
| `payload` | 字符串 | — | 脚本全文；只在 `url`、`path` 都不给时读 |
| `interval` 等未列出的键 | — | — | 不读 |

## rules {#rules}

每项一行规则，语法同 Surge 的 `[Rule]`。
引用 `rule-providers` 声明的规则集写 `RULE-SET,<名>,<策略>`。

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

按名声明规则集。声明读不懂时整个规则集不生效。

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | 必填 | 规则集内容形态；写其他值不生效 |
| `format` | `yaml` / `text` / `mrs` | `yaml` | 内容格式；`classical` 不可配 `mrs` |
| `type` | `inline` / `http` | `http` | 来源；`file` 与其他类型不生效 |
| `payload` | 列表 | — | `type: inline` 时的内容，见下 |
| `url` | 字符串 | — | `type: http` 或省略 `type` 时必填 |
| `interval` | 整数（秒） | — | 更新间隔 |

`type: inline` 时 `payload` 每项的读法随 `behavior`：

| `behavior` | 每项 |
|---|---|
| `domain` | 一个域名 |
| `ipcidr` | 一个 CIDR；一项写错整个规则集不生效 |
| `classical` | 一条无策略规则 |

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

## dns {#dns}

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `nameserver` | 服务器列表或单值 | 空 | DNS 服务器 |
| `default-nameserver` | 服务器列表或单值 | 空 | 默认 DNS 服务器 |
| `fake-ip-filter` | 列表或单值 | 空 | fake-ip 过滤列表 |
| `nameserver-policy` | 映射 | 空 | 域名到服务器或服务器列表 |
| 未列出的键 | — | — | 不生效 |

服务器写法同 Surge 的 `[General]`：IP（可带端口，IPv6 用方括号）、
`system` / `syslib`，或 `udp`、`tcp`、`tls`、`https`、`http`、
`quic`、`system`、`dhcp`、`rcode` 方案的 URL。
一项读不懂，整个键不生效。

三个列表键默认排在配置对应列表之前。键行尾注释写 `#!append`
排在其后，写 `#!replace` 替换配置对应列表：

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

## hosts {#hosts}

域名到解析目标的映射。值写单个目标或目标列表。

| 值 | 说明 |
|---|---|
| IP 或别名域名，可写列表 | 该域名解析到这些目标 |
| `server:<DNS 服务器>` | 该域名的 `nameserver-policy`，服务器写法同 `dns` |
| `script:<脚本名>` | 由该 `dns` 脚本解析 |

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

目标读不懂的条目不生效，其余条目照常读。
