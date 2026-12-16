# <span class="concord-new-title">规则集</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule-providers}

`rule-providers` 按名声明规则集，供 [`rules`](rules.md#rules) 引用。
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

## <span class="concord-new-field">behavior</span> {#behavior}

取值：`domain`、`ipcidr`、`classical`，必填。

```yaml
    behavior: domain
```

`behavior` 声明规则集内容的形态，位于每个规则集声明内，决定 [`payload`](#payload) 每项与远程内容每项的读法。

### <span class="concord-new-title">与 `format` 的分工</span> {#behavior-vs-format}

```yaml
    behavior: domain
    format: mrs
```

它与 [`format`](#format) 并列：`behavior` 管内容形态，`format` 管文件格式。

### <span class="concord-new-title">domain</span> {#behavior-domain}

```yaml
    behavior: domain
    type: inline
    payload:
      - ads.example.com
```

### <span class="concord-new-title">ipcidr</span> {#behavior-ipcidr}

```yaml
    behavior: ipcidr
    type: inline
    payload:
      - 203.0.113.0/24
```

### <span class="concord-new-title">classical</span> {#behavior-classical}

```yaml
    behavior: classical
    type: inline
    payload:
      - DOMAIN,x.test
```

每项是一条无策略规则，写法同 `rules` 的一行但不带策略。

#### <span class="concord-new-title">引用行的策略</span> {#behavior-classical-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

命中与否由引用它的 `RULE-SET` 行的策略决定出站。

## <span class="concord-new-field">format</span> {#format}

取值：`yaml`、`text`、`mrs`。省略时：`yaml`。

```yaml
    format: mrs
```

### <span class="concord-new-title">远程与内联</span> {#format-remote-inline}

```yaml
    format: mrs
    url: https://cdn.test/remote.mrs
```

它对 `url` 给出的远程内容与内联内容同等适用。

### <span class="concord-new-title">yaml</span> {#format-yaml}

```yaml
    format: yaml
```

`behavior: classical` 时格式为 `yaml` 或 `text`。

### <span class="concord-new-title">text</span> {#format-text}

```yaml
    format: text
```

`behavior: classical` 时格式为 `yaml` 或 `text`。

### <span class="concord-new-title">mrs</span> {#format-mrs}

```yaml
    format: mrs
```

## <span class="concord-new-field">type</span> {#type}

取值：`inline`、`http`。省略时：`http`。

```yaml
    type: inline
```

### <span class="concord-new-title">inline</span> {#type-inline}

```yaml
    type: inline
    payload:
      - ads.example.com
```

内容写在同项的 `payload` 中。

### <span class="concord-new-title">http</span> {#type-http}

```yaml
    type: http
    url: https://cdn.test/remote.mrs
```

内容由同项的 `url` 给出；省略 `type` 时同 `http`。

## <span class="concord-new-field">payload</span> {#payload}

类型：列表。省略时：`type: inline` 的规则集无内联内容。

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

`payload` 是 `type: inline` 时的规则集内容，每项随 `behavior` 的形态见 [`behavior`](#behavior) 下各节。

## <span class="concord-new-field">url</span> {#url}

类型：字符串。省略时：`type: http` 或省略 `type` 的规则集无远程内容。

```yaml
    url: https://cdn.test/remote.mrs
```

### <span class="concord-new-title">内容读法</span> {#rule-provider-url-reading}

```yaml
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
```

内容按 `format` 读取、按 `behavior` 解释。

### <span class="concord-new-title">`interval`</span> {#rule-provider-url-interval}

```yaml
    url: https://cdn.test/remote.mrs
    interval: 86400
```

更新间隔由同项的 [`interval`](#interval) 给出。`type: http` 或省略 `type` 时必填。

## <span class="concord-new-field">interval</span> {#interval}

类型：整数（秒）。省略时：更新间隔为宿主缺省；写 `0` 时不更新。

```yaml
    interval: 86400
```

### <span class="concord-new-title">作用对象</span> {#interval-target}

```yaml
    url: https://cdn.test/remote.mrs
    interval: 86400
```

它只对远程内容起作用。

