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

Обязательно. Метод шифрования; поддерживаются следующие методы:

| Категория | Методы |
|---|---|
| AES AEAD | `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv` |
| ChaCha AEAD | `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305` |
| 2022 Blake3 | `2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305` |
| Потоковые шифры | `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20-ietf`, `rc4-md5`, `none` |

## password

Обязательно. Пароль Shadowsocks. Для методов 2022 Blake3 пароль — ключ в кодировке base64.

## udp-over-tcp

Включает передачу UDP через TCP (также требуется общее поле `udp: true`). По умолчанию отключено.

## udp-over-tcp-version

Версия протокола UDP over TCP. Возможные значения: `1`/`2`. По умолчанию: `1`.

## client-fingerprint

Клиентский отпечаток TLS, используемый в рукопожатиях плагинов `shadow-tls` и `jls`; значения см. в разделе [Конфигурация TLS](./tls.md#client-fingerprint).

## Плагины

### plugin

Плагин. Возможные значения: `obfs`/`v2ray-plugin`/`gost-plugin`/`shadow-tls`/`jls`. Если не задан, плагин не используется.

### plugin-opts

Настройки плагина, зависят от `plugin`. Поля `ech-opts` см. в разделе [Конфигурация TLS](./tls.md#ech-opts).

=== "obfs"
    ```{.yaml linenums="1"}
    plugin: obfs
    plugin-opts:
      mode: tls # tls или http
      host: bing.com # по умолчанию bing.com
    ```

=== "v2ray-plugin"
    ```{.yaml linenums="1"}
    plugin: v2ray-plugin
    plugin-opts:
      mode: websocket
      # tls: true # wss
      # host: bing.com # по умолчанию bing.com
      # path: "/"
      # headers:
      #   custom: value
      # mux: true # по умолчанию true, мультиплексирование smux внутри соединения
      # v2ray-http-upgrade: false
      # v2ray-http-upgrade-fast-open: false
      # fingerprint: xxxx # отпечаток SHA256 сертификата сервера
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
      # host: bing.com # по умолчанию bing.com
      # path: "/"
      # headers:
      #   custom: value
      # mux: true # по умолчанию true, мультиплексирование smux v1 внутри каждого соединения
      # fingerprint: xxxx # отпечаток SHA256 сертификата сервера
      # skip-cert-verify: true
      # name-cert-verify: example.com
      # certificate: cert.pem
      # private-key: key.pem
      # ech-opts: # доступно при tls: true
      #   enable: true
    ```

=== "shadow-tls"
    ```{.yaml linenums="1"}
    plugin: shadow-tls
    client-fingerprint: chrome
    plugin-opts:
      host: "cloud.tencent.com"
      password: "password"
      version: 2 # 1/2/3, по умолчанию 2
      # alpn: [h2, http/1.1] # по умолчанию [h2, http/1.1]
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
      # alpn: [h2, http/1.1] # по умолчанию [h2, http/1.1]
    ```
