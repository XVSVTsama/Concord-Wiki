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

[Common Fields](./index.md)

## cipher

Required; specifies the encryption algorithm. The allowed values are listed by category below:

### AES AEAD

`aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv`

### ChaCha AEAD

`chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`

### 2022 Blake3

`2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305`

### Stream Ciphers

`aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20-ietf`, `chacha20`, `xchacha20`, `rc4-md5`, `none`

## password

Required; the Shadowsocks password. When using the 2022 Blake3 family of algorithms, this should be a base64-encoded key. An empty string is refused.

## udp-over-tcp

Encapsulates UDP in a TCP transport; the common `udp` field must also be set to `true`; disabled by default.

## udp-over-tcp-version

Protocol version for UDP over TCP; can be `1` or `2`, default `1`.

## client-fingerprint

Client TLS fingerprint used for the `shadow-tls` and `jls` plugin handshakes; see [TLS Configuration](./tls.md#client-fingerprint) for the allowed values.

## plugin

Specifies the plugin to load; can be `obfs`, `v2ray-plugin`, `gost-plugin`, `shadow-tls`, or `jls`; leave empty to use no plugin.

## plugin-opts

The concrete settings passed to the plugin, whose contents depend on the selected `plugin`. For the field descriptions of `ech-opts`, see [TLS Configuration](./tls.md#ech-opts).

`ech-opts` for `v2ray-plugin` and `gost-plugin` is parsed and takes effect only with `tls: true`; without TLS `v2ray-plugin` treats it as unset (omitted or `null` is accepted, while any other non-mapping value is refused) and `gost-plugin` does not apply its contents either.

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
