---
description: "Concord MITM Stash 覆写（.stoverride）：http、cron、rules、dns 等顶层键说明。"
---

# <span class="concord-new-title">Stash 覆写（.stoverride）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#stash}

顶层展示键读 `name`、`desc`、`icon`、`category`、`author`、`homepage`；
`openUrl`、`manual`、`date`、`version` 不保存，`arguments-version` 无效果。

`arguments` 是参数名到声明的映射：`type` 写 `input`、`select`、`switch`
（其他或缺省按 `input`），`title`、`description`、`default`、
`options`（每项写 `{value, label}` 或直接写值）、`value-type: integer`。
选项全为整数或 `value-type: integer` 时参数按数字读；
`switch` 无 `default` 时缺省 `false`。声明不是映射的参数跳过。
除展示键外，所有值中的 `${args.<名>}` 在读前填入：
整串只有一个引用时保留参数类型，串内引用填文本，
`${args.<名>|json}` 填 JSON，`$${args.<名>}` 是字面文本；
未声明的引用原样保留。映射的键不填。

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

顶层只读 `http`、`cron`、`rules`、`rule-providers`、`script-providers`、
`dns`、`hosts`、`arguments`。`proxies`、`proxy-groups`、`proxy-providers`
不生效，`tiles` 不生效，未列出的顶层键不生效。

- ***`http`*** 各键的值是列表。`mitm` 每项一个主机：
  不带端口按 443，`:*` 为全部端口，`:<端口>` 限定端口。
  `force-http-engine` 每项一个主机，同 `force-http-engine-hosts`。
  `url-rewrite`（或 `rewrite`）每项 `<URL 正则> [<替换>] <类型>`，
  类型读 `reject`、`reject-200`、`reject-img`、`reject-dict`、
  `reject-array`（替换可省或写 `-`）、`302`、`307`、
  `transparent`、`header`（后四者须给替换）。
  `header-rewrite` 每项
  `<URL 正则> request-add|request-del|request-replace|request-replace-regex <名> [值]`
  或 `response-…` 同式；`add`/`replace` 的值取行尾余下文本，
  `replace-regex` 其后写 `<正则> <替换>`。
  `body-rewrite` 每项 `<URL 正则> request-<动作> …` 或 `response-<动作> …`，
  动作读 `replace-regex`（正则与替换成对）、`jq`（其后为 jq 表达式）、
  `json-add`、`json-replace`（键路径与值成对）、`json-del`（键路径），
  键路径同 Loon。`json-add` 只写缺失或为 `null` 的路径，
  `json-replace`、`json-del` 只动既非 `null` 也非 `false` 的路径。
  `mock` 每项是映射：`match`（URL 正则，必填）、`text` 或 `base64`
  （两者都给时取 `base64`）、`status-code`（缺省 200）、
  `headers`（名到值或值列表，覆盖缺省 `Content-Type`）。
  `script` 每项是映射：`name`（必填）、`type`（`request`/`response`，
  其他不生效）、`match`（URL 正则，必填）、`require-body`、`binary-mode`、
  `max-size`、`timeout`、`argument`（字符串）。
  `http` 下非列表的值不生效，其中 `ca`、`ca-passphrase` 由宿主管理不读；
  未列出的列表键每项不生效。
- ***`cron`*** 只读 `script` 列表，每项同 `http.script`，
  以 `cron` 给表达式（必填），`type` 与 `match` 不读。
  `cron` 下其他键不生效。
- ***`script-providers`*** 按脚本名给来源：`url` 或 `path`
  （都给时取 `url`），或 `payload`（脚本全文）；
  其余键如 `interval` 不读。脚本找不到同名提供者时不生效。
- ***`rules`*** 每项一行规则，语法同 Surge 的 `[Rule]`。
- ***`rule-providers`*** 按名声明规则集，`rules` 中以
  `RULE-SET,<名>,<策略>` 引用。`behavior` 必填，读 `domain`、`ipcidr`、
  `classical`；`format` 读 `yaml`（缺省）、`text`、`mrs`
  （`classical` 不可配 `mrs`）。`type: inline` 时 `payload` 是列表：
  `classical` 每项一条无策略规则，`domain` 每项一个域名，
  `ipcidr` 每项一个 CIDR。`type: http` 或省略 `type` 时须给 `url`，
  `interval` 为更新间隔秒数。`type: file` 与其他类型不生效。
- ***`dns`*** 只读 `nameserver`、`default-nameserver`、`fake-ip-filter`
  （列表或单值）与 `nameserver-policy`（域名到服务器或服务器列表），
  其余键不生效。服务器写法同 Surge 的 `[General]`。
