# <span class="concord-new-title">规则集</span> <span class="concord-new-badge">✦ Concord 引入</span> {#rule-providers}

规则集用于高效引用大量规则，并支持后台更新。`rule-providers` 按名声明规则集，之后在 `rules` 中用 `RULE-SET` 引用：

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

## <span class="concord-new-field">behavior</span> {#behavior}

```yaml
    behavior: domain
```

取值：`domain`、`ipcidr`、`classical`，必填；声明内容形态，决定 [`payload`](#payload) 每项与远程内容每项的读法，与管文件格式的 [`format`](#format) 并列。

`classical` 每项是一条无策略规则，写法同 `rules` 的一行但不带策略，命中后的出站由引用它的 `RULE-SET` 行的策略决定。

## <span class="concord-new-field">format</span> {#format}

```yaml
    format: mrs
```

取值：`yaml`、`text`、`mrs`，省略时 `yaml`；远程内容按 `format` 读取，内联内容直接按 `behavior` 解释，`behavior: classical` 时格式为 `yaml` 或 `text`。

## <span class="concord-new-field">type</span> {#type}

```yaml
    type: inline
```

取值：`inline`、`http`，省略时 `http`；`inline` 的内容写在同项的 `payload` 中，`http` 的内容由同项的 `url` 给出。

## <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

类型：列表；`type: inline` 时必须提供的规则集内容，每项随 `behavior` 的形态。缺少 `payload` 会拒绝整个规则集，空列表可以通过。

## <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/remote.mrs
```

类型：字符串；内容按 `format` 读取、按 `behavior` 解释，更新间隔由同项的 [`interval`](#interval) 给出，`type: http` 或省略 `type` 时必填，省略时该规则集无远程内容。

## <span class="concord-new-field">interval</span> {#interval}

```yaml
    interval: 86400
```

类型：整数（秒），只对远程内容起作用；省略时更新间隔为宿主缺省，写 `0` 时不更新。
