# Smart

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

结合健康检查延迟与近期真实连接表现自动选择成员。每个成员有一个分数，分数越低越优先；面板中的 `now` 显示面向新站点的首选成员。

## 通用字段

以下通用字段均可使用，含义见[通用字段](./index.md)：`name`、`type`、`proxies`、`use`、`use-position`、`url`、`interval`、`timeout`、`max-failed-times`、`empty-fallback`、`lazy`、`disable-udp`、`filter`、`exclude-filter`、`exclude-type`、`expected-status`、`include-all`、`include-all-proxies`、`include-all-providers`、`hidden`、`icon`。

## tolerance

节点切换容差，单位为毫秒，默认 `0`。当前成员的分数在最优分数加容差以内时保持当前成员不切换，避免在表现接近的成员间频繁跳动。

## policy-priority

按成员名称调整优先级的规则串，由 `pattern:factor` 对组成，多个对以 `;` 分隔，如 `'^East$:1.5; (?i)jp:0.5'`。

* `pattern` 与成员名称匹配：能编译为正则表达式时按正则匹配，否则按子串匹配。名称中含 `:` 时在 `pattern` 中写作 `\:`。
* 成员按顺序匹配规则，第一个命中的规则生效；无规则命中时系数为 `1`。
* `factor` 为正数。成员延迟先除以 `factor` 再参与评分：`factor` 大于 `1` 时该成员更优先，小于 `1` 时更靠后。
* 格式不正确的对（缺少 `:`、`factor` 不是正数等）跳过，其余对照常生效。

## 选择行为

* **评分**：成员分数以健康检查探针延迟的中位数为基础，经 `policy-priority` 系数修正（延迟除以系数）后，再叠加近期连接失败带来的惩罚。失败惩罚随时间衰减，衰减节奏由 `interval` 决定；`interval` 为 `0` 时惩罚半衰期为 300 秒。
* **容差内不切换**：见 [tolerance](#tolerance)。
* **慢连接修正**：同一成员到不同站点的连续两次成功 TCP 拨号都明显慢于探针延迟（超过探针延迟的 3 倍且超出量大于 `tolerance`）时，该成员的延迟按两次中较短的一次抬高，修正持续一个 `interval`（无定时测试时为 300 秒），期间同时影响新 TCP 站点与 UDP 的选择；一次正常拨号即清除修正。
* **按站点记忆**：TCP 连接按站点（可注册域名或目标 IP）记住所用成员，每次使用后保留 1 小时，期间探针结果的变化不会把该站点挪走。同一站点连续两次拨号或 TLS 首响应明显变慢时，下一条连接可改试其他成员；UDP 不做按站点记忆。
* **临时踢出**：成员连续失败达到 `max-failed-times`（默认 `5`）时临时踢出选择范围，恢复后重新参与。
* **手动固定**：手动选中某成员后固定使用该成员（面板显示为 `fixed`），直至取消选择或该成员被踢出。
* **连接内重试**：未手动固定时，一条连接拨号失败后可在同一连接内换其他成员重试，最多再试四个成员。

学习状态只保存在内存中，网络变化或成员集合变化时重置。已有连接不受成员切换影响；首字节之后的速度不参与评分。两个集合中出现同名成员时，该名称跳过延迟学习，给成员取唯一名称可让每个成员都被学习。
