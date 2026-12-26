# TLS 配置

本节汇总各协议节点可配置的 TLS 选项。协议支持的字段与 SNI 使用的键（`sni` 或 `servername`）见各协议页。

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

是否启用 TLS，默认关闭。

`trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`shadowquic`、`naive` 这些节点强制走 TLS，不需要填写本项；`vmess`、`vless`、`http`、`socks5`、`gost-relay` 则由该字段控制开关。

## sni

TLS 握手中的服务器名称指示（SNI）。使用 `sni` 的协议有 `trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`http`、`gost-relay` 和 `naive`。

不填写时会取 `server` 中的地址。`masque` 与 `shadowquic` 的 `sni` 有各自的默认值，见协议页。

## servername

同样表示服务器名称指示（SNI），但只有 `vmess` 和 `vless` 使用这个字段名。

留空时同样以 `server` 的地址代替。

## fingerprint

服务端证书的 SHA256 指纹，用来固定校验对端证书。

* 若填写的是叶子证书的指纹（即直接包含所访问 SNI 名称的那张证书），就只核对服务端实际返回的证书是否与之相符；
* 若填写的是中间证书或根证书的指纹，则检查服务端证书链是否由该证书签发，同时确认其满足 SNI/servername 的名称要求；
* 这里指的是整张证书的指纹，而不是 HPKP 那种对公钥计算的指纹。

## alpn

应用层协议协商（ALPN）列表，是一个字符串数组，按优先级从高到低排列。

当两端都使用 ALPN 时，会从列表里协商出一个共同协议；若没有交集，连接就无法建立。

## skip-cert-verify

跳过对服务端证书的常规校验，默认关闭。即使开启跳过，只要填写了 `fingerprint` 或 `name-cert-verify`，相应的固定校验或名称校验依旧会执行。

## name-cert-verify

只改变证书中 DNSName 的比对目标，不会影响 SNI。

## certificate

客户端证书，可写 PEM 文本或给出证书文件路径；与 `private-key` 一起配置后启用双向 TLS（mTLS）。

## private-key

客户端私钥，同样是 PEM 文本或文件路径；和 `certificate` 同时提供时启用双向 TLS（mTLS）。

## client-fingerprint

客户端 TLS 指纹（基于 uTLS），让 ClientHello 模仿真实浏览器的样式。

可选值包括 `chrome`、`firefox`、`safari`、`ios`、`android`、`edge`、`360`、`qq`、`chrome120`、`firefox120`、`safari16`、`random`、`none`；选择 `random` 时会按权重随机挑一种浏览器指纹。

旧名称 `chrome_psk`、`chrome_psk_shuffle`、`chrome_padding_psk_shuffle`、`chrome_pq`、`chrome_pq_psk` 均按 `chrome` 处理，`randomized` 则等同于 `random`。

该设置适用于 `vmess`、`vless`、`trojan`、`anytls`、`gost-relay`，以及 `ss`、`snell` 中 `shadow-tls`/`jls` 插件的握手。对 `hysteria`、`hysteria2`、`tuic` 这类 QUIC 节点，填写后会被忽略，它只作用于 TCP TLS 握手。`naive` 的指纹固定为 Chrome。

## reality-opts {#reality-opts}

REALITY 相关设置。只要配置了这一项且其中 `public-key` 不为空，REALITY 就会启用；它适用于 `vmess`、`vless`、`trojan`。当节点使用 `ws` 或 `httpupgrade` 传输并启用 TLS（且未配置 `shadow-tls-opts` 或 `jls-opts`）时，`reality-opts` 会像 mihomo 一样被忽略并记录 info，节点按普通 TLS 连接；未启用 TLS 或同时配置了 `shadow-tls-opts`/`jls-opts` 时，节点构建会失败。

### reality-opts.public-key

写在 `reality-opts` 内部，填写与服务端 REALITY 私钥配对的公钥，为 base64url 编码的 32 字节。若写成空字符串，REALITY 会静默保持关闭，按普通 TLS 连接。

### reality-opts.short-id

服务端配置的 short id 之一，必须是十六进制字符串，长度为偶数且不超过 16 位。

### reality-opts.support-x25519mlkem768

是否启用 X25519MLKEM768 密钥交换，默认关闭。

## ech-opts

Encrypted Client Hello 相关的配置。

支持的节点类型有 `vmess`、`vless`、`trojan`、`anytls`、`hysteria`、`hysteria2`、`tuic`、`naive`；对于 `ss`，`v2ray-plugin` 与 `gost-plugin` 的 ECH 配置写在 `plugin-opts` 内部。

### ech-opts.enable

是否进行 ECH，默认关闭。

### ech-opts.config

以 base64 编码的 ECH 配置，按 Go `StdEncoding` 规则解码（忽略 `\r`、`\n`，允许非零的尾部填充位）。留空时会通过 DNS 的 HTTPS 记录向外部查询。

如果服务端拒绝 ECH 并给出 `retry_configs`，客户端会带上该列表再尝试一次，TCP 与 QUIC 都支持，且对拨号的每个服务器地址分别进行。采纳该列表前，会用默认根证书按 ECH 配置的 `public_name` 校验服务端的外层证书；`skip-cert-verify`、`name-cert-verify` 与 `fingerprint` 不适用于这次被拒绝的握手。Hysteria2 的 realm-opts 节点在下一次拨号时使用该列表。

### ech-opts.query-server-name

自动查询 ECH 配置时，向 DNS 请求哪个域名对应的记录。

## shadow-tls-opts

ShadowTLS 相关配置，可用于 `vmess`、`vless`、`trojan`、`anytls`。

ShadowTLS 的 SNI 直接取节点自身的 `sni`/`servername`，而节点的证书校验与指纹选项则用于约束握手目标。若 `password` 和 `version` 都未填写，则不会启用。

### shadow-tls-opts.version

ShadowTLS 版本，可选 `1`、`2`、`3`，默认 `2`。

### shadow-tls-opts.password

ShadowTLS 使用的密码。

## jls-opts

JLS 相关配置，可用于 `vmess`、`vless`、`trojan`、`anytls`。

JLS 的 SNI 也复用节点自身的 `sni`/`servername`。`username` 与 `password` 需要一起提供，或者一起留空；都没有填写时不会启用 JLS。

### jls-opts.username

JLS 认证用的用户名。

### jls-opts.password

JLS 认证用的密码。
