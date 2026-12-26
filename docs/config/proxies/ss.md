# Shadowsocks

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  type: ss
  server: server
  port: 443
  cipher: aes-128-gcm
  password: "password"
  udp: true
  udp-over-tcp: false
  udp-over-tcp-version: 2
  ip-version: ipv4
  plugin: obfs
  plugin-opts:
    mode: tls
  smux:
    enabled: false
```

[通用字段](./index.md)

## cipher

必填，指定加密算法，可选值按类别列出如下：

### AES AEAD

`aes-128-gcm`、`aes-256-gcm`、`aes-128-ccm`、`aes-256-ccm`、`aes-128-gcm-siv`、`aes-256-gcm-siv`

### ChaCha AEAD

`chacha20-ietf-poly1305`、`xchacha20-ietf-poly1305`

### 2022 Blake3

`2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm`、`2022-blake3-chacha20-poly1305`、`2022-blake3-chacha8-poly1305`

### 流密码

`aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`chacha20-ietf`、`chacha20`、`xchacha20`、`rc4-md5`、`none`

## password

必填，Shadowsocks 密码。使用 2022 Blake3 系列算法时，这里应填写 base64 编码的密钥。空字符串会被拒绝。

## udp-over-tcp

把 UDP 封装进 TCP 传输；需同时将通用字段 `udp` 设为 `true`，默认关闭。

## udp-over-tcp-version

UDP over TCP 的协议版本，可取 `1` 或 `2`，默认 `1`。

## client-fingerprint

用于 `shadow-tls`、`jls` 插件握手的客户端 TLS 指纹，可选值见 [TLS 配置](./tls.md#client-fingerprint)。

## plugin

指定要加载的插件，可选 `obfs`、`v2ray-plugin`、`gost-plugin`、`shadow-tls`、`jls`；留空则不使用插件。

## plugin-opts

传给插件的具体设置，内容取决于所选的 `plugin`。其中 `ech-opts` 的字段说明见 [TLS 配置](./tls.md#ech-opts)。

`v2ray-plugin` 与 `gost-plugin` 的 `ech-opts` 只在 `tls: true` 时解析并生效；未启用 TLS 时 `v2ray-plugin` 将其视为未设置（省略或写 `null` 都合法，其他非映射值仍会被拒绝），`gost-plugin` 也不应用其内容。

=== "obfs"
    ```{.yaml linenums="1"}
    plugin: obfs
    plugin-opts:
      mode: tls # tls 或 http
      host: bing.com # 默认 bing.com
    ```

=== "v2ray-plugin"
    ```{.yaml linenums="1"}
    plugin: v2ray-plugin
    plugin-opts:
      mode: websocket
      # tls: true # wss
      # host: bing.com # 默认 bing.com
      # path: "/"
      # headers:
      #   custom: value
      # mux: true # 默认 true，连接内 mux.cool 多路复用
      # v2ray-http-upgrade: false
      # v2ray-http-upgrade-fast-open: false
      # fingerprint: xxxx # 服务端证书 SHA256 指纹
      # skip-cert-verify: true
      # name-cert-verify: example.com
      # certificate: cert.pem
      # private-key: key.pem
      # ech-opts:
      #   enable: true
    ```

=== "gost-plugin"
    ```{.yaml linenums="1"}
    plugin: gost-plugin
    plugin-opts:
      mode: websocket
      # tls: true # wss
      # host: bing.com # 默认 bing.com
      # path: "/"
      # headers:
      #   custom: value
      # mux: true # 默认 true，每条连接内 smux v1 多路复用
      # fingerprint: xxxx # 服务端证书 SHA256 指纹
      # skip-cert-verify: true
      # name-cert-verify: example.com
      # certificate: cert.pem
      # private-key: key.pem
      # ech-opts: # tls: true 时可用
      #   enable: true
    ```

=== "shadow-tls"
    ```{.yaml linenums="1"}
    plugin: shadow-tls
    client-fingerprint: chrome
    plugin-opts:
      host: "cloud.tencent.com"
      password: "password"
      version: 2 # 1/2/3，默认 2
      # alpn: [h2, http/1.1] # 默认 [h2, http/1.1]
      # fingerprint: xxxx
      # skip-cert-verify: true
      # name-cert-verify: example.com
      # certificate: cert.pem
      # private-key: key.pem
    ```

=== "jls"
    ```{.yaml linenums="1"}
    plugin: jls
    client-fingerprint: chrome
    plugin-opts:
      host: "www.example.com"
      username: "jls-user"
      password: "password"
      # alpn: [h2, http/1.1] # 默认 [h2, http/1.1]
    ```
