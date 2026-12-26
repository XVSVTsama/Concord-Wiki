# Select

```{.yaml linenums="1"}
proxy-groups:
- name: Proxy
  type: select
  proxies:
  - ss
  - vmess
  - auto
  # default-selected: ss
  # disable-udp: true
```

这是手动选路组：连接经当前选中的成员出站，选中项可以通过面板或 API 切换。

尚未手动选择时使用 `default-selected`；该值未设置时，使用组内第一个成员。

## 通用字段

其余通用选项见[通用字段](./index.md)。

## default-selected

指定尚未手动选择时采用的成员。该值为空，或所写名称不在当前成员中时，回退为组内第一个成员。

手动选择一旦发生，就以手动选择的结果为准。
