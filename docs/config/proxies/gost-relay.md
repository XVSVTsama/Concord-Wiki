# <span class="concord-new-title">Gost relay</span> <span class="concord-new-badge">✦ Concord 新增</span> {#gost-relay}

支持 TCP 和目标绑定的 UDP。

```{.yaml linenums="1"}
proxies:
- name: "gost-relay"
  type: gost-relay
  server: server
  port: 443
  # username: username
  # password: "password"
  # forward: false
  # mux: false
  # tls: true
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # client-fingerprint: chrome
  # udp: true
```

[通用字段](./index.md)

服务端需开启 `nodelay: true`，使 CONNECT 在应用数据之前得到应答。

启用 `mux` 时，服务端需设置 `mux.version: 1`。

## username / password

relay 认证的用户名与密码。

## <span class="concord-new-field">forward</span>

转发模式，默认关闭。启用后连接不携带目标地址，由服务端按其转发配置决定去向。

## <span class="concord-new-field">mux</span>

在每条连接上启用 smux v1 多路复用，默认关闭。

## tls

在 relay 连接外层启用 TLS，默认关闭。

TLS 字段见 [TLS 配置](./tls.md)：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`、`client-fingerprint`。

## udp

传输 UDP（目标绑定的 UDP 会话），默认关闭。
