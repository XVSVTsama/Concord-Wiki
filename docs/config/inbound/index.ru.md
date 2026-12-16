---
description: "Настройки входящих в Concord: как прокси-порты, TUN и серверы протоколов listeners принимают трафик."
---

# Конфигурация входящих подключений

Concord принимает трафик через прокси-порты, TUN и Listeners. Доступность входящего подключения из публичной сети зависит от адреса прослушивания, системной маршрутизации и настроек брандмауэра.

`listeners`, `tunnels` и описанные ниже быстрые варианты запускаются и останавливаются хостом.
При автономном запуске через `concord run` они открываются при старте.

На Android привилегированные порты 1–1023 из конфигурации пропускаются.

## Способы настройки

### Прокси-порты

Верхнеуровневые `port`, `socks-port`, `mixed-port`, `redir-port` и `tproxy-port` подходят для конфигураций, которым нужен только один фиксированный набор прокси-портов.
См. [Прокси-порты](./port.md).

### TUN

Верхнеуровневая конфигурация `tun` перехватывает системный трафик; см. [TUN](./tun.md).

### Listeners

`listeners` может создать несколько входящих подключений одновременно. Для каждого можно отдельно задать тип, адрес прослушивания, порт и общие поля, такие как `rule` и `proxy`.

```{.yaml linenums="1"}
listeners:
  - name: socks5-in-1
    type: socks
    port: 10808
    # listen: 0.0.0.0 # по умолчанию прослушиваются все адреса
    # rule: sub-rule-name1 # подправило; если пусто, используются rules
    # proxy: proxy # непустое значение передаёт трафик этого входящего подключения напрямую указанному исходящему
    # udp: false # по умолчанию true
```

См. [Общие поля Listener](./listeners/index.md).

!!! warning
    `listen: 0.0.0.0` прослушивает все сетевые интерфейсы. Входящие подключения без TLS, такие как HTTP, SOCKS и Mixed, не следует открывать напрямую в публичную сеть.

## Типы Listener {#listener-types}

| Назначение | Типы |
|---|---|
| Прикладной прокси | [HTTP](./listeners/http.md), [SOCKS](./listeners/socks.md), [Mixed](./listeners/mixed.md) |
| Прозрачный прокси | [Redirect](./listeners/redirect.md), [TProxy](./listeners/tproxy.md) |
| Проброс портов | [Tunnel](./listeners/tunnel.md) |
| Серверная сторона зашифрованного прокси | [Shadowsocks](./listeners/ss.md), [VMess](./listeners/vmess.md), [VLESS](./listeners/vless.md), [Trojan](./listeners/trojan.md), [AnyTLS](./listeners/anytls.md), [Snell](./listeners/snell.md), [Mieru](./listeners/mieru.md) |
| Серверная сторона QUIC / UDP | [TUIC v4](./listeners/tuic-v4.md), [TUIC v5](./listeners/tuic-v5.md), [Hysteria2](./listeners/hysteria2.md), [Hysteria2 Realm](./listeners/hysteria2-realm.md), [ShadowQUIC](./listeners/shadowquic.md) |

Верхнеуровневый `tunnels` — альтернативная запись проброса портов; см. [Tunnel](../tunnels.md).

## Быстрые варианты {#shortcuts}

`ss-config`, `vmess-config` и `tuic-server` быстро создают соответствующие входящие подключения; входящий трафик обрабатывается согласно настроенному `mode`, как и для других входящих подключений.

`ss-config` и `vmess-config` используют формат `scheme://пользователь:ключ@адрес-прослушивания:порт`. Можно указать несколько адресов прослушивания через запятую.

Для `ss-config` пользователь — это метод шифрования, а ключ — пароль. Для `vmess-config` пользователь — имя пользователя, а ключ — UUID.

```{.yaml linenums="1"}
ss-config: ss://2022-blake3-aes-256-gcm:vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg=@:23456
vmess-config: vmess://1:9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68@:12345

tuic-server:
  enable: true
  listen: 127.0.0.1:10443 # можно указать несколько адресов через запятую
  token: # TUIC v4
    - TOKEN
  # users: # TUIC v5; можно настраивать вместе с token
  #   00000000-0000-0000-0000-000000000000: PASSWORD-0
  #   00000000-0000-0000-0000-000000000001: PASSWORD-1
  certificate:./server.crt
  private-key:./server.key
  congestion-controller: bbr
  # cwnd: 0 # начальное окно перегрузки BBR (пакеты), 0 — значение по умолчанию 32
  max-idle-time: 15000
  authentication-timeout: 1000
  alpn:
    - h3
  max-udp-relay-packet-size: 1500
```

У `tuic-server` дополнительно есть `enable` и `listen`; остальные поля такие же, как в [TUIC v4](./listeners/tuic-v4.md) / [TUIC v5](./listeners/tuic-v5.md).
Однако у него нет `client-auth-type`, `client-auth-cert`, `bbr-profile` и `mux-option`.

Не открывается, если `enable` равен `false` или не указан.

!!! note
    Быстрые варианты подходят для простых сценариев. Используйте `listeners`, когда нужны дополнительные параметры протокола или отдельная маршрутизация.
