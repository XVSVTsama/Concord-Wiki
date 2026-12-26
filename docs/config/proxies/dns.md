# DNS

选择 `dns` 作为出站时，流量会被转入内置的 [DNS](../dns/index.md) 模块处置，整个处理过程留在内核内部完成。

```{.yaml linenums="1"}
proxies:
- name: "dns-out"
  type: dns
```

此类型不读取 `server` 和 `port`，其他选项见[通用字段](./index.md)。
