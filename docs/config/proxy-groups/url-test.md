# Url-test

```{.yaml linenums="1"}
proxy-groups:
- name: "自动选择"
  type: url-test
  proxies:
  - ss
  - vmess
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # tolerance: 50
  # lazy: true
```

按健康检查延迟自动选择成员，使用可用成员中延迟最低者；全部不可用时使用第一个成员。

手动选中某成员后固定使用该成员，面板显示为 `fixed`。该成员不可用时暂时自动选择，固定不撤销，恢复可用后重新固定；与 `fallback` 不可用即撤销固定不同。

## 通用字段

参阅[通用字段](./index.md)。

## tolerance

节点切换容差，单位为毫秒，默认 `0`，最大 `65535`，超出时按 `65535` 处理。

当前成员仍可用，且延迟不超过最低延迟加容差时，保持不切换。避免在延迟接近的成员间频繁跳动。
