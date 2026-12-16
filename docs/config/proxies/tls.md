# TLS 配置

各协议节点可用的 TLS 字段。是否可用、SNI 字段名（`sni` 或 `servername`）随协议而定，见各协议页示例。

```{.yaml linenums="1"}
proxies:
- name: "tls-example"
  type: vless
  server: server
  port: 443
  uuid: uuid
  tls: true
  servername: example.com
  fingerprint: xxx
  alpn:
  - h2
  - http/1.1
  skip-cert-verify: true
  # name-cert-verify: example.com
  # certificate: cert.pem
  # private-key: key.pem
  client-fingerprint: chrome
  # ech-opts:
  #   enable: true
  #   config: base64_encoded_config
  #   query-server-name: xxx.com
  # reality-opts:
  #   public-key: xxxx
  #   short-id: xxxx
  #   support-x25519mlkem768: true
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
```

## tls

启用 TLS，默认关闭。

`trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`shadowquic`、`naive` 强制启用 TLS，无需填写。`vmess`、`vless`、`http`、`socks5`、`gost-relay` 由此字段开关。

## sni / servername

服务器名称指示（SNI）。`vmess`、`vless` 使用 `servername`；`trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`http`、`gost-relay`、`naive` 使用 `sni`。`socks5` 不使用此字段。

为空时使用 `server` 的地址。`masque`、`shadowquic` 的 `sni` 另有默认，见协议页。

## fingerprint

服务端证书的 SHA256 指纹，固定校验服务端证书。可通过以下命令获取：

```bash
openssl x509 -noout -fingerprint -sha256 -inform pem -in yourcert.pem
```

!!! warning

    * 填入叶子证书（包含 SNI 名称的证书）的指纹时，只验证服务端发来的证书是否符合该指纹
    * 填入中间证书或根证书的指纹时，验证服务端证书链是否由该证书签发，并符合 SNI/servername 要求
    * 此处是完整证书的指纹，不是 HPKP 的证书公钥指纹

## alpn

应用层协议协商列表（字符串数组），按优先顺序排列。

双方都支持 ALPN 时从列表中选定一个，无共同协议则连接失败。`http`、`socks5`、`gost-relay`、`naive` 节点不使用此字段。

参阅 [Application-Layer Protocol Negotiation](https://en.wikipedia.org/wiki/Application-Layer_Protocol_Negotiation)

## skip-cert-verify

跳过证书验证，默认关闭。填写 `fingerprint` 或 `name-cert-verify` 时，对应的固定校验/名称校验仍然执行。

## name-cert-verify

仅修改证书 DNSName 校验目标，不修改 SNI。

## certificate

客户端证书，PEM 文本或证书文件路径。与 `private-key` 同时填写时启用 mTLS。`naive` 不支持此字段。

## private-key

客户端私钥，PEM 文本或私钥文件路径。与 `certificate` 同时填写时启用 mTLS。`naive` 不支持此字段。

## client-fingerprint

客户端 TLS 指纹（uTLS），模拟浏览器的 ClientHello。

可选值 `chrome`/`firefox`/`safari`/`ios`/`android`/`edge`/`360`/`qq`/`chrome120`/`firefox120`/`safari16`/`random`/`none`。`random` 按权重随机选定一种浏览器指纹。

旧名称 `chrome_psk`、`chrome_psk_shuffle`、`chrome_padding_psk_shuffle`、`chrome_pq`、`chrome_pq_psk` 按 `chrome` 处理，`randomized` 按 `random` 处理。

适用于 `vmess`、`vless`、`trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`gost-relay`，以及 `ss`、`snell` 的 `shadow-tls`/`jls` 插件握手。`http`、`socks5`、`naive` 节点不使用此字段（`naive` 固定使用 Chrome 指纹）。

## reality-opts

REALITY 配置。填写且 `public-key` 非空时启用 REALITY。适用于 `vmess`、`vless`、`trojan`；不能与 `ws`/`httpupgrade` 传输组合。

### reality-opts.public-key

必须，REALITY 服务端私钥对应的公钥（base64url 编码的 32 字节）。

### reality-opts.short-id

服务端 short id 之一，为偶数长度、至多 16 位的十六进制字符串。

### reality-opts.support-x25519mlkem768

支持 X25519MLKEM768 密钥交换，默认关闭。

## ech-opts

ECH（Encrypted Client Hello）配置。

适用于 `vmess`、`vless`、`trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`naive`。`ss` 的 `v2ray-plugin`/`gost-plugin` 在 `plugin-opts` 内填写。

### ech-opts.enable

启用 ECH，默认关闭。

### ech-opts.config

base64 编码的 ECH 配置。为空时通过 DNS 的 HTTPS 记录查询获取。

服务端拒绝 ECH 并返回 `retry_configs` 时，TCP 连接会以该列表重试一次。

### ech-opts.query-server-name

通过 DNS 查询 ECH 配置时使用的域名。

## shadow-tls-opts

ShadowTLS 配置，适用于 `vmess`、`vless`、`trojan`、`anytls`。

使用节点自身的 `sni`/`servername` 作为 ShadowTLS 的 SNI。节点的证书校验与指纹设置作用于握手目标。`password` 与 `version` 都不填时不启用。

### shadow-tls-opts.version

ShadowTLS 版本，支持 `1`/`2`/`3`，默认 `2`。

### shadow-tls-opts.password

ShadowTLS 密码。

## jls-opts

JLS 配置，适用于 `vmess`、`vless`、`trojan`、`anytls`。

使用节点自身的 `sni`/`servername` 作为 JLS 的 SNI。`username` 与 `password` 必须同时填写或同时省略，省略时不启用。

### jls-opts.username

JLS 用户名。

### jls-opts.password

JLS 密码。
