# DNS

`dns` 出站会将请求劫持到内部 [DNS](../dns/index.md) 模块，所有请求均在内部处理。

```{.yaml linenums="1"}
proxies:
- name: "dns-out"
  type: dns
```

无需 `server`/`port`，其余字段见[通用字段](./index.md)。
