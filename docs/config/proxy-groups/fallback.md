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

按成员在列表中的先后顺序，选第一个健康检查可用的成员；如果所有成员都不可用，则使用第一个成员。

手动选中某个成员后，会固定使用它，面板同样显示为 `fixed`。一旦该成员不再可用，就撤销固定，恢复按顺序选择。

## 通用字段

其余通用选项见[通用字段](./index.md)。
