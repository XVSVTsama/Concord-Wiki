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

[Общие поля](./index.md)

## cipher

Обязательное поле: алгоритм шифрования; допустимые значения перечислены по категориям ниже:

### AES AEAD

`aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv`

### ChaCha AEAD

`chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`

### 2022 Blake3

`2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305`

### Потоковые шифры

`aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20-ietf`, `chacha20`, `xchacha20`, `rc4-md5`, `none`

## password

Обязательное поле: пароль Shadowsocks. При использовании алгоритмов семейства 2022 Blake3 здесь указывается ключ в кодировке base64. Пустая строка отклоняется.

## udp-over-tcp

Инкапсулирует UDP в TCP; одновременно необходимо установить общее поле `udp` в `true`; по умолчанию отключено.

## udp-over-tcp-version

Версия протокола UDP over TCP: допустимые значения `1` или `2`, по умолчанию `1`.

## client-fingerprint

Клиентский TLS-отпечаток, используемый в рукопожатии плагинов `shadow-tls` и `jls`; допустимые значения см. в разделе [Конфигурация TLS](./tls.md#client-fingerprint).

## plugin

Указывает загружаемый плагин: допустимые значения `obfs`, `v2ray-plugin`, `gost-plugin`, `shadow-tls`, `jls`; пустое значение означает отсутствие плагина.

## plugin-opts

Параметры, передаваемые плагину; их состав зависит от выбранного `plugin`. Описание полей `ech-opts` см. в разделе [Конфигурация TLS](./tls.md#ech-opts).

`ech-opts` для `v2ray-plugin` и `gost-plugin` разбирается и действует только при `tls: true`; без TLS `v2ray-plugin` считает его незаданным (пропуск или `null` допускаются, любое другое значение не-отображение отклоняется), а `gost-plugin` также не применяет его содержимое.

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
