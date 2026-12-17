# <span class="concord-new-title">force-http-engine</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-force-http-engine}

每项一个主机，写法同 Surge `[General]` 的 `force-http-engine-hosts`，可带端口、`*` 与 `?` 通配；省略时无主机并入：

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

命中的明文 HTTP 进入 HTTP 引擎，重写与脚本对其生效，TLS 不解密；与 [`mitm`](mitm.md) 的分工在协议一侧。
