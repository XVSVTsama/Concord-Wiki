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

手动选择成员的代理组：连接经当前选中的成员出站，选中项可通过 API 或面板切换。未手动选择时使用 `default-selected`，再未设置时使用第一个成员。

## 通用字段

参阅[通用字段](./index.md)。

## default-selected

默认选择的成员名称。为空或所填名称不在组内时，默认选择组中第一个成员。手动选择后以手动选择为准。
