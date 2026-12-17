# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-mitm}

启用 MitM 后，命中列表的 HTTPS 请求会用配置的 CA 证书解密，再交给 HTTP 引擎处理。每项一个主机，支持通配符和端口；省略端口时只匹配 443：

```yaml
http:
  mitm:
    - "-ads.example.com"
    - "*.example.com"
    - "api.example.org:8443"
```

条目并入配置的 MITM `hostname` 列表，按列表顺序取首个命中项；宽泛条目排在排除项前时，后面的排除不会生效。命中的 HTTPS 解密后交 HTTP 引擎处理，重写、`mock` 与 `script` 对其请求与响应生效；明文 HTTP 不依赖此列表。

## <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

端口写 `*` 为全部端口，写具体端口只解密该端口。

## <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

主机名前缀 `-` 表示排除；排除规则优先于包含规则，例如 `-api.example.com`。端口写 `*`、`0` 或留空表示全部端口。
