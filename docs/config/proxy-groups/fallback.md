# Fallback

```{.yaml linenums="1"}
proxy-groups:
- name: "fallback"
  type: fallback
  proxies:
  - ss
  - vmess
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # lazy: true
```

按成员顺序选择第一个健康检查可用的成员；全部成员均不可用时使用第一个成员。手动选中某成员后固定使用该成员（面板显示为 `fixed`），该成员不可用时恢复按顺序选择。

## 通用字段

参阅[通用字段](./index.md)。
