# Listener 通用字段

`listeners` 的每一项是一个入站，由宿主启动和停止。
绑定失败的端口会被记录，并在下次重载时重试，其余端口照常服务。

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

入站名称，必填，不可重复。可用于匹配[入站规则](../../rules/inbound-process.md#in-name)的 `IN-NAME`。
入站类型和用户可分别用 `IN-TYPE`、`IN-USER` 匹配。

## type

入站类型，必填。可用类型见[入站配置](../index.md#listener-types)。

## listen

监听地址，IP 字面量。默认 `0.0.0.0`（所有地址）。顶层 `allow-lan` 不缩小 Listener 的监听范围。

## port

监听端口。支持单个端口和端口范围，如 `200,302`、`401-429`，多个端口各打开一个监听。
不填写或填 `0` 时由系统选择端口。

## routing-mark

为监听 socket 设置 routing-mark，仅 Linux 和 Android 生效，默认 `0`（不设置）。

## rule

使用[子规则](../../sub-rule.md)作为该入站的匹配规则。为空时使用 [`rules`](../../rules/index.md)。

## proxy

将该入站流量直接交由指定的[出站代理](../../proxies/index.md)或[策略组](../../proxy-groups/index.md)处理。
为空时按 `rules`（或 `rule` 指定的子规则）匹配。


## TLS {#tls}

VMess、VLESS、Trojan、AnyTLS、Hysteria2、Hysteria2 Realm、TUIC 可配置 TLS：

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

### certificate / private-key

`certificate` 与 `private-key` 同时填写才启用 TLS；只填一项时 TCP 类 Listener 按无 TLS 服务（`client-auth-type` 或 `ech-key` 非空时该入站被跳过），Hysteria2、TUIC 不生成自签证书、该入站无法启动。
路径须在主目录内，文件变化时自动重载。

### client-auth-type / client-auth-cert

`client-auth-type` 与 `client-auth-cert` 为 mTLS 配置。
`client-auth-cert` 不为空且 `client-auth-type` 为空、`none` 或无法识别时，按 `require-and-verify` 处理（要求并验证客户端证书）。

### ech-key

`ech-key` 适用于 VMess、VLESS、Trojan、AnyTLS、Hysteria2 Realm。
启用时须同时填写 `certificate` 和 `private-key`，证书需覆盖 ECH 配置中的 `public_name`。密钥使用 X25519 HPKE KEM。

### Hysteria2 / TUIC

Hysteria2 和 TUIC 始终使用 TLS；`certificate` 与 `private-key` 均未填写时自动生成自签证书，跨重载保留。

## 安全封装 {#security}

以下封装与普通 TLS 互斥，同一 Listener 只能启用一种：

### reality-config

适用于 VMess、VLESS、Trojan，字段见各协议页示例。

### shadow-tls

适用于 Shadowsocks、Snell、VMess、VLESS、Trojan、AnyTLS，支持 v1 / v2 / v3。

### jls-config

适用于 Shadowsocks、Snell、VMess、VLESS、Trojan、AnyTLS。
未通过 JLS 认证的连接回落到 `dest`。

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

`shadow-tls` 的 `wildcard-sni: all` 会让任何人借该入站转发到任意主机的 443 端口，应使用 `authed`（上游 compatibility.md 的提示）。

## 传输层 {#carriers}


VMess、VLESS、Trojan 可配置传输层：



### ws-path

不为空时开启 WebSocket，值为路径。

### grpc-service-name

不为空时开启 gRPC，值为服务名。


VLESS 还可配置 `xhttp-config`，见 [VLESS](./vless.md)。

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

不填写 `mux-option` 也接受 sing-mux 连接。`padding: true` 时要求客户端填充。

TUIC、Hysteria2、ShadowQUIC 解析 `mux-option` 但不使用：sing-mux 连接被拒绝，`padding` 与 `brutal` 不生效。

`brutal.enabled: true` 在 Linux、Android 以外使该入站被跳过（含 TUIC、Hysteria2、ShadowQUIC）；在 Linux、Android 上需要内核加载 tcp-brutal 模块。

