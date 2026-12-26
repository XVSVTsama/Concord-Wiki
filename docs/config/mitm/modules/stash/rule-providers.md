# 规则集 {#rule-providers}

规则集用于批量引用大量规则，并支持从远程更新。`rule-providers` 以名称为键声明规则集，随后在 `rules` 中通过 `RULE-SET` 引用：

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

## behavior {#behavior}

```yaml
    behavior: domain
```

取值 `domain`、`ipcidr` 或 `classical`，必填。它规定规则集内容的形态，决定 [`payload`](#payload) 中每项以及远程内容每项的读法，与描述文件格式的 [`format`](#format) 相互独立。

`classical` 的每项是一条不带策略的规则，写法和 `rules` 中的一行相同但省略策略列；命中后的出站由引用该规则集的 `RULE-SET` 行决定。

## format {#format}

```yaml
    format: mrs
```

取值 `yaml`、`text` 或 `mrs`，省略时为 `yaml`。远程内容按 `format` 读取，内联内容不经过文件格式解析而直接按 `behavior` 解释，但声明本身仍须满足上述取值限制，且 `behavior: classical` 时不能使用 `mrs`。

## type {#type}

```yaml
    type: inline
```

取值 `inline` 或 `http`，省略时为 `http`。`inline` 的内容写在同一项的 `payload` 中，`http` 的内容由同一项的 `url` 给出；无效的 `type`，以及缺少所需 `url` 或 `payload` 的声明，都会使该规则集被忽略。

## payload {#payload}

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

类型：列表。`type: inline` 时必须提供规则集内容，每项随 `behavior` 的形态书写；缺少 `payload` 会使整个规则集被忽略，但空列表可以通过。

## url {#url}

```yaml
    url: https://cdn.test/remote.mrs
```

类型：字符串。内容按本项的 `format` 读取、按 `behavior` 解释，更新间隔由同项的 [`interval`](#interval) 指定。`type` 为 `http` 或省略时必须提供 `url`，缺少时该规则集会被忽略；`type: inline` 不使用 `url`。

## interval {#interval}

```yaml
    interval: 86400
```

类型：整数，单位为秒。只对远程规则集有意义；省略时使用宿主默认的更新间隔，写 `0` 表示不自动更新。
