# NaiveProxy {#naiveproxy}

NaiveProxy устанавливает туннель через HTTP/2 CONNECT; при установке `quic` в `true` используется HTTP/3, а TLS всегда включён.

```{.yaml linenums="1"}
proxies:
- name: "naive"
  type: naive
  server: server
  port: 443
  username: username
  password: "password"
  # quic: false
  # udp: true
  # udp-over-tcp: true
  # udp-over-tcp-version: 2
  # insecure-concurrency: 1
  # headers:
  #   X-Foo: bar
  # stream-receive-window: 1048576
  # quic-session-receive-window: 2097152
  # quic-congestion-control: bbr
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # ech-opts:
  #   enable: true
```

[Общие поля](./index.md)

## username

Имя пользователя для аутентификации NaiveProxy.

## password

Пароль для аутентификации NaiveProxy.

## quic

Определяет, использовать ли HTTP/3 (QUIC). При включении используется QUIC, иначе HTTP/2; по умолчанию отключено.

## udp

Узел поддерживает UDP только тогда, когда общее поле `udp` установлено в `true` и одновременно задано `udp-over-tcp: true`.

## udp-over-tcp

Также требует сочетания с `udp: true`; когда оба параметра включены, UDP-трафик передаётся через UDP-over-TCP.

## udp-over-tcp-version

Версия протокола UDP-over-TCP: допустимые значения `1` или `2`, по умолчанию `2`.

## insecure-concurrency

Количество параллельных соединений, поддерживаемых одновременно, по умолчанию `1`; новые туннели по очереди распределяются между ними; значения меньше `1` считаются равными `1`.

## headers

Дополнительные заголовки, отправляемые с запросом CONNECT: ключ — имя заголовка, значение — строка.

## stream-receive-window

Размер окна приёма каждого потока в HTTP/2 (в байтах). При значении `0` или отсутствии поля используется значение по умолчанию — 128 MiB.

## quic-session-receive-window

Размер окна приёма QUIC-сессии (в байтах). При `0` или отсутствии поля используется значение по умолчанию; действует только при `quic: true`.

## quic-congestion-control

Алгоритм управления перегрузкой для QUIC: допустимые значения `bbr`, `cubic`, `reno`. Если поле пустое, используется алгоритм по умолчанию; действует только при `quic: true`.

## Поля TLS

Значения параметров TLS, таких как `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `ech-opts`, см. в разделе [Конфигурация TLS](./tls.md).
