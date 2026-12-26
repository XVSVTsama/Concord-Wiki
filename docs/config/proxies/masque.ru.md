# MASQUE

```{.yaml linenums="1"}
proxies:
# masque
- name: "masque"
  type: masque
  server: server.com
  port: 443
  private-key: BASE64_ENCODED_PRIVATE_KEY
  public-key: BASE64_ENCODED_PUBLIC_KEY
  ip: 172.16.0.2/32
  ipv6: fd00::2/128
  mtu: 1280
  udp: true
  # ip-stack:
  #   congestion-controller: cubic
  # sni: example.com
  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy 发出连接
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # 强制 dns 远程解析，默认值为 false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在 remote-dns-resolve 为 true 时生效
  # congestion-controller: bbr
  # bbr-profile: standard # standard/conservative/aggressive，默认 standard
  # cwnd: 32
  # uri: https://cloudflareaccess.com
  # skip-cert-verify: false
  # handshake-timeout: 30

# masque-h3-l4proxy
- name: "masque-h3-l4proxy"
  type: masque
  server: server.com
  port: 443
  private-key: BASE64_ENCODED_PRIVATE_KEY
  public-key: BASE64_ENCODED_PUBLIC_KEY
  udp: false # l4proxy 模式仅支持 TCP
  # ip-stack:
  #   congestion-controller: cubic
  network: h3-l4proxy
  # remote-dns-resolve: true # 强制 dns 远程解析，默认值为 false
  # dns: [ tcp://1.1.1.1, tcp://1.0.0.1 ] # 仅在 remote-dns-resolve 为 true 时生效，l4 模式仅 TCP
  # congestion-controller: bbr
  # handshake-timeout: 30

# masque-h2
- name: "masque-h2"
  type: masque
  server: server.com
  port: 443
  private-key: BASE64_ENCODED_PRIVATE_KEY
  public-key: BASE64_ENCODED_PUBLIC_KEY
  ip: 172.16.0.2/32
  ipv6: fd00::2/128
  mtu: 1280
  udp: true
  # ip-stack:
  #   congestion-controller: cubic
  # sni: example.com
  network: h2
  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy 发出连接
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # 强制 dns 远程解析，默认值为 false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在 remote-dns-resolve 为 true 时生效
  # handshake-timeout: 30
```

[Общие поля](./index.md)

## private-key

Обязательное поле: закрытый ключ ECDSA в кодировке base64.

## public-key

Обязательное поле: открытый ключ ECDSA сервера, также в кодировке base64.

## ip

Локальный IPv4-адрес, используемый в туннеле; можно указать CIDR с длиной префикса или только IP, например `172.16.0.2/32`. В режимах `quic`, `h3`, `h2` необходимо задать хотя бы одно из полей — `ip` или `ipv6`.

## ipv6

Локальный IPv6-адрес, назначенный в туннеле; формат — CIDR или отдельный адрес, например `fd00::2/128`.

## mtu

MTU туннеля, по умолчанию `1280`; допустимый диапазон — от 40 до 65535.

## udp

Определяет, передаётся ли UDP; по умолчанию отключено.

## ip-stack

Параметры стека IP-протоколов внутри туннеля.

### ip-stack.congestion-controller

Алгоритм управления перегрузкой для TCP-трафика в туннеле: допустимые значения `cubic`, `reno`, `bbr`, по умолчанию `cubic`; при указании `bbr3` фактически используется `cubic`.

## remote-dns-resolve

После включения целевые доменные имена разрешаются через список `dns` внутри туннеля; по умолчанию отключено; если `dns` пуст, этот параметр не действует.

## dns

Список DNS-серверов для удалённого разрешения (массив строк); используется при `remote-dns-resolve: true`.

Принимаются адреса UDP- или TCP-серверов напрямую; в режиме `h3-l4proxy` необходимо использовать адреса с префиксом `tcp://`. Любой элемент, не являющийся буквальным адресом UDP/TCP-сервера, приводит к ошибке сборки узла.

## congestion-controller

Алгоритм управления перегрузкой уровня QUIC: допустимые значения `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, `bbr_meta_v2`; по умолчанию используется Cubic.

## network

Можно задать `quic`, `h3` (CONNECT-IP поверх HTTP/3), `h2` (CONNECT-IP поверх HTTP/2 capsule) или `h3-l4proxy` (L4-прокси, проксирующий только TCP); по умолчанию `quic`, а любые другие значения обрабатываются как `quic`. В режимах `quic`, `h3` и `h2` необходимо указать хотя бы одно из полей `ip` или `ipv6`, а `h3-l4proxy` в них не нуждается.

!!! note
    Если в остальных режимах нужно передавать UDP, также необходимо установить общее поле `udp` в `true`.

## handshake-timeout

Максимальное время ожидания рукопожатия в секундах, по умолчанию `0`; при `0` действует только тайм-аут внешнего соединения.

## uri

Фиксированный URI для запросов CONNECT-IP, по умолчанию `https://cloudflareaccess.com`; значение должно быть URI `http` или `https` с именем хоста.

## sni

SNI в TLS-рукопожатии. Если поле не указано, в зависимости от выбранного режима используется имя по умолчанию Cloudflare MASQUE.

## skip-cert-verify

Определяет, пропускать ли проверку сертификата сервера; по умолчанию отключено. При значении `true` также пропускается проверка открытого ключа по `public-key`; при `false` открытый ключ конечной точки должен пройти проверку по закреплённому `public-key`.

## bbr-profile

Агрессивность BBR: допустимые значения `standard`, `conservative`, `aggressive`, по умолчанию `standard`; действует только при алгоритмах управления перегрузкой семейства BBR.

## cwnd

Начальное окно перегрузки BBR в пакетах, по умолчанию `32`.
