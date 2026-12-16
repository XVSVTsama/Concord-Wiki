# <span class="concord-new-title">rules</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rules}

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
