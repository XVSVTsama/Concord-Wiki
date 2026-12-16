# <span class="concord-new-title">规则与规则集（rules、rule-providers）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rules}

`rules` 每项一行规则，语法同 Surge 的 `[Rule]`：
形式为 `类型,载荷,策略[,选项…]`，排在配置自身规则之前，
按列表顺序逐条匹配。引用 `rule-providers` 声明的规则集时，
写 `RULE-SET,<名>,<策略>`：

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

- 类型：列表，每项一行规则字符串。
- 省略时：无规则并入。

策略写 `DIRECT` 为直连，`REJECT` 等为拒绝，其余名字为
配置中的出站名。`RULE-SET` 的载荷是
[`rule-providers`](#rule-providers) 中声明的规则集名，
策略决定命中该集的连接的出站。

## <span class="concord-new-field">rule-providers</span> {#rule-providers}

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

### <span class="concord-new-field">behavior</span> {#behavior}

```yaml
    behavior: domain
```

- 取值：`domain`、`ipcidr`、`classical`，必填。

`behavior` 声明规则集内容的形态，位于每个规则集声明内，
决定 [`payload`](#payload) 每项与远程内容每项的读法：
`domain` 为域名，`ipcidr` 为 CIDR，`classical` 为无策略
规则行。它与 [`format`](#format) 并列：`behavior` 管内容
形态，`format` 管文件格式。

### <span class="concord-new-field">format</span> {#format}

```yaml
    format: mrs
```

- 取值：`yaml`、`text`、`mrs`。
- 省略时：`yaml`。

`format` 是规则集内容的格式，对 `url` 给出的远程内容与
内联内容同等适用。`behavior: classical` 时格式为
`yaml` 或 `text`。

### <span class="concord-new-field">type</span> {#type}

```yaml
    type: inline
```

- 取值：`inline`、`http`。
- 省略时：`http`。

`type` 决定规则集内容的来源：`inline` 时内容写在同项的
`payload` 中，`http`（含省略）时内容由同项的 `url` 给出。

### <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

- 类型：列表。
- 省略时：`type: inline` 的规则集无内联内容。

`payload` 是 `type: inline` 时的规则集内容，每项随
`behavior` 为：

| `behavior` | 每项 |
|---|---|
| `domain` | 一个域名 |
| `ipcidr` | 一个 CIDR |
| `classical` | 一条无策略规则 |

`classical` 的每项写法同 `rules` 的一行但不带策略，
如 `DOMAIN,x.test`；命中与否由引用它的 `RULE-SET` 行的
策略决定出站。

### <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/remote.mrs
```

- 类型：字符串。
- 省略时：`type: http` 或省略 `type` 的规则集无远程内容。

`url` 是远程规则集的地址，与 `behavior`、`format` 并列：
内容按 `format` 读取、按 `behavior` 解释。更新间隔由
同项的 [`interval`](#interval) 给出。

### <span class="concord-new-field">interval</span> {#interval}

```yaml
    interval: 86400
```

- 类型：整数（秒）。
- 省略时：更新间隔为宿主缺省；写 `0` 时不更新。

`interval` 是 `url` 规则集的更新间隔，位于同一规则集
声明内，只对远程内容起作用。
