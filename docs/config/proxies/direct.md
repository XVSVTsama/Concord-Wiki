# DIRECT

直连出站，连接直接从本机发出。始终承载 TCP 与 UDP。

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

字段见[通用字段](./index.md)。无需 `server`/`port`；`ip-version` 决定目标域名解析所用的 IP 版本。
