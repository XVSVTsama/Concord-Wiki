# <span class="concord-new-title">Smart</span> <span class="concord-new-badge">✦ Concord 新增</span> {#smart}

```{.yaml linenums="1"}
proxy-groups:
- name: "Auto"
  type: smart
  proxies:
  - East
  - West
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  tolerance: 20
  policy-priority: '^East$:1.5'
```

结合健康检查延迟与近期真实连接表现自动选择成员。每个成员有一个分数，分数越低越优先。

面板中的 `now` 显示面向新站点的首选成员。

## 通用字段

参阅[通用字段](./index.md)。

## <span class="concord-new-field">tolerance</span>

节点切换容差，单位为毫秒，默认 `0`，最大 `65535`，超出时按 `65535` 处理。

当前成员的分数在最优分数加容差以内时保持不切换。避免在表现接近的成员间频繁跳动。

## <span class="concord-new-field">policy-priority</span>

按成员名称调整优先级。由 `pattern:factor` 对组成，多个对以 `;` 分隔，如 `'^East$:1.5; (?i)jp:0.5'`。

* `pattern` 与成员名称匹配：能编译为正则表达式时按正则匹配，否则按子串匹配。名称中含 `:` 时在 `pattern` 中写作 `\:`。
* 成员按顺序匹配规则，第一个命中的规则生效；无规则命中时系数为 `1`。
* `factor` 为正数，成员延迟先除以 `factor` 再参与评分。`factor` 大于 `1` 时该成员更优先，小于 `1` 时更靠后。
* 格式不正确的对（缺少 `:`、`factor` 不是正数等）跳过，其余对照常生效。

