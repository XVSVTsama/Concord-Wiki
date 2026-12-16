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

Required. The encryption method; the following methods are supported:

| Category | Methods |
|---|---|
| AES AEAD | `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv` |
| ChaCha AEAD | `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305` |
| 2022 Blake3 | `2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305` |
| Stream ciphers | `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20-ietf`, `rc4-md5`, `none` |

## password

Required. The Shadowsocks password. For the 2022 Blake3 methods, the password is a base64-encoded key.

## udp-over-tcp

Enables transporting UDP over TCP (the common field `udp: true` is also required). Disabled by default.

## udp-over-tcp-version

The UDP over TCP protocol version. Possible values: `1`/`2`. Default: `1`.

## client-fingerprint

The client TLS fingerprint used in the `shadow-tls` and `jls` plugin handshakes; see [TLS Configuration](./tls.md#client-fingerprint) for the values.

## Plugins

### plugin

The plugin. Possible values: `obfs`/`v2ray-plugin`/`gost-plugin`/`shadow-tls`/`jls`. If not set, no plugin is used.

### plugin-opts

Plugin settings, depending on `plugin`. For the fields of `ech-opts`, see [TLS Configuration](./tls.md#ech-opts).

=== "obfs"
    ```{.yaml linenums="1"}
    plugin: obfs
    plugin-opts:
      mode: tls # tls or http
      host: bing.com # default bing.com
    ```

=== "v2ray-plugin"
    ```{.yaml linenums="1"}
    plugin: v2ray-plugin
    plugin-opts:
      mode: websocket
      # tls: true # wss
      # host: bing.com # default bing.com
      # path: "/"
      # headers:
      #   custom: value
      # mux: true # default true, smux multiplexing within the connection
      # v2ray-http-upgrade: false
      # v2ray-http-upgrade-fast-open: false
      # fingerprint: xxxx # server certificate SHA256 fingerprint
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
      # host: bing.com # default bing.com
      # path: "/"
      # headers:
      #   custom: value
      # mux: true # default true, smux v1 multiplexing within each connection
      # fingerprint: xxxx # server certificate SHA256 fingerprint
      # skip-cert-verify: true
      # name-cert-verify: example.com
      # certificate: cert.pem
      # private-key: key.pem
      # ech-opts: # available when tls: true
      #   enable: true
    ```

=== "shadow-tls"
    ```{.yaml linenums="1"}
    plugin: shadow-tls
    client-fingerprint: chrome
    plugin-opts:
      host: "cloud.tencent.com"
      password: "password"
      version: 2 # 1/2/3, default 2
      # alpn: [h2, http/1.1] # default [h2, http/1.1]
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
      # alpn: [h2, http/1.1] # default [h2, http/1.1]
    ```
