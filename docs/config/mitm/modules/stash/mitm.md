# mitm {#http-mitm}

开启 MITM 后，命中的 HTTPS 请求会使用配置的 CA 解密，然后交给 HTTP 引擎处理。列表每一项是一个主机模式，支持通配符和端口；不写端口时只匹配 443：

```yaml
http:
  mitm:
    - "-ads.example.com"
    - "*.example.com"
    - "api.example.org:8443"
```

这些条目会追加到目标配置的 MITM `hostname` 列表，位于配置自身的条目之后。匹配时按列表顺序取第一条命中的规则，因此排除项如果排在宽泛规则后面，就不会再被检查到。解密后的请求与响应可被重写、`mock` 与 `script` 处理；明文 HTTP 不依赖这个列表。

## `*.example.com:*` {#mitm-host-all-ports}

端口写 `*`（或 `0`）表示全部端口；写具体端口时只匹配该端口。

## `-ads.example.com` {#mitm-host-exclusion}

主机名前的 `-` 表示排除。条目按列表顺序匹配，排除项必须放在更宽泛的规则之前，否则宽泛规则会先命中而让排除失效。端口写 `*` 或 `0` 表示全部端口；省略端口时只匹配 443。
