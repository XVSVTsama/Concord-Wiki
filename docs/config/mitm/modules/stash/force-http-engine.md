# <span class="concord-new-title">force-http-engine</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-force-http-engine}

每项写一个主机，写法同 Surge `[General]` 的
`force-http-engine-hosts`。命中的明文 HTTP 过 HTTP 引擎，
TLS 不解密：

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

类型：列表，每项一个主机字符串，可带端口与 `*` 通配。省略时：无主机并入该列表。

## <span class="concord-new-title">`mitm`</span> {#force-vs-mitm}

```yaml
http:
  mitm:
    - "*.example.com"
```

## <span class="concord-new-title">`force-http-engine` 的分工</span> {#force-division}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

`force-http-engine` 决定哪些明文 HTTP 连接进入 HTTP 引擎，使重写与脚本对其生效。两者的分工在协议一侧。
