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

必须，加密方法，支持以下方法：

| 类别 | 方法 |
|---|---|
| AES AEAD | `aes-128-gcm`、`aes-256-gcm`、`aes-128-ccm`、`aes-256-ccm`、`aes-128-gcm-siv`、`aes-256-gcm-siv` |
| ChaCha AEAD | `chacha20-ietf-poly1305`、`xchacha20-ietf-poly1305` |
| 2022 Blake3 | `2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm`、`2022-blake3-chacha20-poly1305`、`2022-blake3-chacha8-poly1305` |
| 流密码 | `aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`chacha20-ietf`、`rc4-md5`、`none` |

## password

必须，Shadowsocks 密码。2022 Blake3 方法的密码为 base64 编码的密钥。

## udp-over-tcp

启用 UDP over TCP 传输 UDP（同时需通用字段 `udp: true`），默认关闭。

## udp-over-tcp-version

UDP over TCP 协议版本，可选 `1`/`2`，默认 `1`。

## client-fingerprint

`shadow-tls`、`jls` 插件握手使用的客户端 TLS 指纹，取值见 [TLS 配置](./tls.md#client-fingerprint)。

## 插件

### plugin

插件，可选 `obfs`/`v2ray-plugin`/`gost-plugin`/`shadow-tls`/`jls`，不填则无插件。

### plugin-opts

插件设置，随 `plugin` 而定。`ech-opts` 的字段见 [TLS 配置](./tls.md#ech-opts)。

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
      # mux: true # 默认 true，连接内 smux 多路复用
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
