# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-mitm}

每项一个要解密的主机，可带 `*` 通配，不写端口时按 443；省略时无主机并入解密列表：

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

`-` 前缀为排除条目，该主机不解密。
