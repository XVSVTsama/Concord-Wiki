# force-http-engine {#http-force-http-engine}

`http.force-http-engine` 的条目会被解析为模块视图中的独立列表 `force-http-hostname`，交由宿主决定是否采用；内核运行时不会直接应用该列表。每项是一个主机模式，可以带端口，并支持 `*` 与 `?` 通配；省略该键时不会并入任何主机：

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

这些条目的含义是宿主要求把命中的明文 HTTP 交给 HTTP 引擎处理，而 TLS 不解密；内核在这里只负责解析和展示该列表。
