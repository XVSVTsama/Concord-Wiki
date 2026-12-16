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
  # идентификатор исходящего прокси. Если значение не пусто, соединение выполняется через указанный proxy
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # принудительное удалённое разрешение DNS; по умолчанию false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # действует только при remote-dns-resolve: true
  # congestion-controller: bbr
  # bbr-profile: standard # standard/conservative/aggressive, по умолчанию standard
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
  udp: false # режим l4proxy поддерживает только TCP
  # ip-stack:
  #   congestion-controller: cubic
  network: h3-l4proxy
  # remote-dns-resolve: true # принудительное удалённое разрешение DNS; по умолчанию false
  # dns: [ tls://1.1.1.1, tls://1.0.0.1 ] # действует только при remote-dns-resolve: true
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
  # идентификатор исходящего прокси. Если значение не пусто, соединение выполняется через указанный proxy
  # dialer-proxy: "ss1"
  # remote-dns-resolve: true # принудительное удалённое разрешение DNS; по умолчанию false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # действует только при remote-dns-resolve: true
  # handshake-timeout: 30
```

## Получение конфигурации masque

Сгенерируйте её инструментом [usque](https://github.com/Diniboy1123/usque).

[Общие поля](./index.md)

## private-key

Обязательное поле. Закрытый ключ ECDSA в кодировке base64.

## public-key

Обязательное поле. Открытый ключ ECDSA в кодировке base64 (открытый ключ сервера).

!!! note
    Уберите маркеры начала и конца PEM, такие как `-----BEGIN PUBLIC KEY-----` и `-----END PUBLIC KEY-----`, а также переводы строк PEM `\n`.

## ip

Локальный адрес IPv4 в формате CIDR или голого IP, например `172.16.0.2/32`. В режимах `quic`/`h2` необходимо указать хотя бы одно из полей `ip` и `ipv6`.

## ipv6

Локальный адрес IPv6 в формате CIDR или голого IP, например `fd00::2/128`.

## mtu

MTU туннеля. По умолчанию: `1280`. Диапазон 40–65535.

## udp

Поддержка UDP. По умолчанию отключено.

## ip-stack

Конфигурация IP-стека.

### ip-stack.congestion-controller

Алгоритм контроля перегрузки TCP внутри туннеля: `cubic`, `reno` или `bbr`. По умолчанию: `cubic`. Значение `bbr3` работает как `cubic`.

## remote-dns-resolve

Когда включено, целевые домены разрешаются через серверы `dns` внутри туннеля. По умолчанию отключено.

## dns

Серверы DNS для удалённого разрешения (массив строк); действует при `remote-dns-resolve: true`.

Принимаются только буквальные адреса серверов UDP/TCP. В режиме `h3-l4proxy` это должны быть адреса `tcp://`.

## congestion-controller

Алгоритм контроля перегрузки QUIC: `cubic`, `new_reno`, `bbr`, `bbr_meta_v1` или `bbr_meta_v2`. Если поле не указано, используется Cubic по умолчанию.

## network

`quic` (CONNECT-IP поверх HTTP/3), `h2` (CONNECT-IP поверх капсул HTTP/2) или `h3-l4proxy` (L4-прокси только для TCP). По умолчанию: `quic`.

!!! note
    Режим `h3-l4proxy` поддерживает только TCP; для UDP в остальных режимах также требуется общее поле `udp: true`.

## handshake-timeout

Тайм-аут рукопожатия. По умолчанию: `0` секунд. Значение `0` означает, что применяется только внешний тайм-аут соединения.

## uri

Фиксированный URI запроса CONNECT-IP. По умолчанию: `https://cloudflareaccess.com`. Должен быть URI `http`/`https` с именем хоста.

## sni

SNI для TLS; если поле не указано, используется имя Cloudflare MASQUE по умолчанию для данного режима.

## skip-cert-verify

Пропускает проверку сертификата сервера. По умолчанию отключено. Открытый ключ конечной точки закреплён и проверяется через `public-key`.

## bbr-profile

Агрессивность BBR: `standard`, `conservative` или `aggressive`. По умолчанию: `standard`. Действует, когда контроль перегрузки относится к семейству BBR.

## cwnd

Начальное окно перегрузки BBR (в пакетах). По умолчанию: `32`.
