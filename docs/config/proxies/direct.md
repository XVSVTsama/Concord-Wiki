# DIRECT

不经过任何代理协议，TCP 与 UDP 均可直接发出。

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

[通用字段](./index.md)

该类型不接受 `server` 与 `port`；解析目标域名时使用哪个 IP 版本，由 `ip-version` 控制。
