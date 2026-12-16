# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-mitm}

每项写一个要解密的主机。不写端口时按 443：

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

类型：列表，每项一个主机字符串，可带 `*` 通配。省略时：无主机并入解密列表。

## <span class="concord-new-title">`*.example.com`</span> {#mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

## <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

```yaml
http:
  mitm:
    - "*.example.com:*"
```

全部端口。

## <span class="concord-new-title">`*.example.com:8443`</span> {#mitm-host-port}

```yaml
http:
  mitm:
    - "*.example.com:8443"
```

只解密该端口。

## <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

```yaml
http:
  mitm:
    - "-ads.example.com"
```

`-` 前缀为排除条目，该主机不解密。

## <span class="concord-new-title">`hostname`</span> {#mitm-hostname}

```yaml
http:
  mitm:
    - "*.example.com"
```

条目并入配置的 MITM `hostname` 列表。

## <span class="concord-new-title">命中的 HTTPS</span> {#mitm-matched-https}

```yaml
http:
  mitm:
    - "*.example.com"
```

命中的 HTTPS 解密后交 HTTP 引擎处理。下面的重写、`mock` 与 `script` 对其请求与响应生效。

## <span class="concord-new-title">明文 HTTP</span> {#mitm-plain-http}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

明文 HTTP 不依赖此列表。
