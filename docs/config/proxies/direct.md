# DIRECT

直连，支持 TCP 与 UDP。

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

[通用字段](./index.md)

无需 `server`/`port`。`ip-version` 决定目标域名解析所用的 IP 版本。
