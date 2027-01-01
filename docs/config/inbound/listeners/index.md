# Listener 通用字段

`listeners` 中的每一个元素都代表一个入站，由宿主负责启停。
端口绑定失败时会被记录下来，等待下一次重载重试；同一配置里的其他端口不受影响，继续服务。

```{.yaml linenums="1"}
listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    listen: 0.0.0.0
    routing-mark: 0
    rule: sub-rule-1
    proxy: proxy
```

## name

入站的名称，必填且在同一份配置中不能重复。规则可以用 `IN-NAME` 匹配它（见[入站规则](../../rules/index.md#in-name)）；此外，`IN-TYPE`、`IN-USER` 和 `IN-PORT` 分别匹配入站类型、用户名和端口。

## type

协议类型，必填；可用值列在[入站配置](../index.md#listener-types)。

## listen

监听的 IP 地址，需写 IP 字面量。不填时默认 `0.0.0.0`；顶层的 `allow-lan` 不会缩小命名 Listener 的监听范围。

## port

监听端口，可以写单个数字或端口范围，例如 `200,302`、`401-429`；写多个端口时会分别建立监听。
省略该项或写 `0` 时，交给系统挑选端口。

## routing-mark

给监听 socket 设置 routing-mark。仅 Linux 和 Android 支持，默认 `0` 表示不设置。

## rule

用指定的[子规则](../../rules/sub-rule.md)作为该入站的匹配规则；留空时使用 [`rules`](../../rules/index.md)。

## proxy

把这个入站的流量直接交给指定的[出站代理](../../proxies/index.md)或[策略组](../../proxy-groups/index.md)，不再走规则匹配。
留空时按 `rules` 匹配，或者使用 `rule` 指定的子规则。


## TLS {#tls}

VMess、VLESS、Trojan、AnyTLS、Hysteria2、Hysteria2 Realm 和 TUIC 都能配置 TLS：

```{.yaml linenums="1"}
certificate: ./server.crt # 证书 PEM 文本，或主目录内的证书路径
private-key: ./server.key # 私钥 PEM 文本，或主目录内的私钥路径
client-auth-type: "" # "" / request / require-any / verify-if-given / require-and-verify
client-auth-cert: ./client-ca.crt # 客户端 CA 证书 PEM 文本，或主目录内的路径
ech-key: | # ECH 密钥，PEM 文本或主目录内的路径
  -----BEGIN ECH KEYS-----
  ...
  -----END ECH KEYS-----
```

### certificate

证书可以是 PEM 文本，也可以是主目录内的文件路径；路径必须留在主目录内，文件变化后会自动重载。
只有 `certificate` 与 `private-key` 同时存在时才会启用 TLS。只写其中一项时，TCP 类 Listener 会退回无 TLS 服务；若同时还实际启用了客户端证书认证或提供了 `ech-key`，该入站会被跳过。对 Hysteria2 与 TUIC 来说，只写一项并不会触发自动生成自签证书，入站将无法启动。

### private-key

私钥可以是 PEM 文本，也可以是主目录内的文件路径；路径须在主目录内，文件变化后自动重载。
同样，只有 `certificate` 和 `private-key` 都填写才会启用 TLS，其余行为与 `certificate` 一致。

### client-auth-type

客户端证书（mTLS）的校验模式，可取值 `""`、`request`、`require-any`、`verify-if-given`、`require-and-verify`。

### client-auth-cert

客户端 CA 证书的 PEM 文本，或主目录内的文件路径。
当 `client-auth-cert` 非空而 `client-auth-type` 为空、写 `none` 或写了无法识别的值时，效果等同于 `require-and-verify`，也就是强制要求并验证客户端证书。

### ech-key

`ech-key` 可用于 VMess、VLESS、Trojan、AnyTLS 与 Hysteria2 Realm。
启用时必须同时提供 `certificate` 和 `private-key`，并且证书要覆盖 ECH 配置中的 `public_name`。密钥使用 X25519 HPKE KEM。
TUIC、Hysteria2 与 `tuic-server` 属于 QUIC 入口，配置 `ech-key` 时会被跳过。

### 自签证书

Hysteria2 和 TUIC 始终运行在 TLS 上；如果 `certificate` 与 `private-key` 都没写，核心会自动生成一张自签证书，并在重载时继续沿用。

## 安全封装 {#security}

下面这些安全封装与普通 TLS 互斥，同一个 Listener 只能开启一种：

### reality-config

可搭配 VMess、VLESS、Trojan 使用，字段写法参见各协议页的示例。

### shadow-tls

可搭配 Shadowsocks、Snell、VMess、VLESS、Trojan 和 AnyTLS，支持 v1、v2、v3 三个版本。

### jls-config

可搭配 Shadowsocks、Snell、VMess、VLESS、Trojan 与 AnyTLS。
JLS 认证失败的连接会被转到 `dest` 指定的目标。

```{.yaml linenums="1"}
shadow-tls:
  enable: true
  version: 3 # 1 / 2 / 3
  # password: shadow-tls-password # v2 配置项
  users: # v3 配置项，至少一个
    - name: shadow-tls-user
      password: shadow-tls-password
  handshake:
    dest: www.example.com:443
    # proxy: "" # 握手目标经哪个出站连接
  # handshake-for-server-name: # v2 / v3 按 SNI 指定握手目标
  #   example.com:
  #     dest: example.com:443
  # strict-mode: false
  # wildcard-sni: "" # authed / all
jls-config:
  enable: true
  users: # 至少一个
    - username: jls-user
      password: jls-password
  dest: www.example.com:443 # 未认证连接的回落目标
  # sni: www.example.com # 留空时从 dest 推导
  # alpn: [h2, http/1.1] # 默认 [h2, http/1.1]
  # proxy: "" # 回落目标经哪个出站连接
  # rate-limit: 0 # 回落转发限速，单位 bit/s，0 表示不限速
```

`shadow-tls` 的 `wildcard-sni: all` 允许任何来源借这个入站向任意主机的 443 端口发起转发。

## 传输层 {#carriers}


VMess、VLESS 与 Trojan 都支持下列传输层：



### ws-path

填写后即启用 WebSocket，值就是路径；留空则不开启。

### grpc-service-name

填写后即启用 gRPC，值为服务名；留空则不开启。


VLESS 另外支持 `xhttp-config`，见 [VLESS](./vless.md)。

## mux-option {#mux}

Shadowsocks、VMess、VLESS、Trojan 的 sing-mux 由 `mux-option` 控制：

```{.yaml linenums="1"}
mux-option:
  padding: true
  brutal:
    enabled: true
    up: 1000 # 默认 Mbps，也可写 "100 Mbps" 等
    down: 1000
```

即使不写 `mux-option`，入站仍接受 sing-mux 连接；把 `padding` 设为 `true` 后，则要求客户端进行填充。

TUIC、Hysteria2 和 ShadowQUIC 会解析 `mux-option` 但不使用它：这些类型不接受 sing-mux 连接，`padding` 和 `brutal` 都不会生效。

把 `brutal.enabled` 设为 `true` 后，在 Linux 和 Android 以外的平台上整个入站都会被跳过（TUIC、Hysteria2、ShadowQUIC 也一样）；在 Linux、Android 上则需要内核先加载 tcp-brutal 模块。
