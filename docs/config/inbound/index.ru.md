---
description: "Настройки входящих подключений Concord: как прокси-порты, TUN и серверы протоколов listeners принимают трафик."
---

# Конфигурация входящих подключений

Входящие точки входа Concord делятся на три категории: прокси-порты, TUN и Listeners. Доступность точки входа из внешней сети зависит от адреса прослушивания, системной маршрутизации и настроек брандмауэра.

`listeners`, `tunnels` и описанные ниже быстрые варианты запускает и останавливает хост; при запуске отдельным процессом эти точки входа открываются сразу после старта.

На Android привилегированные порты 1–1023 из конфигурации пропускаются: попытка прослушивания не выполняется.

## Верхнеуровневые точки входа

### Прокси-порты

Верхнеуровневые `port`, `socks-port`, `mixed-port`, `redir-port` и `tproxy-port` объявляют фиксированные прокси-порты; их поведение описано в разделе [Прокси-порты](./port.md).

### TUN

Верхнеуровневый `tun` объявляет входящее подключение виртуального сетевого интерфейса; см. [TUN](./tun.md).

### Listeners

`listeners` позволяет объявить несколько входящих подключений за раз. Для каждого можно отдельно указать тип протокола, адрес прослушивания и порт, а также использовать общие поля, такие как `rule` и `proxy`.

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

Значение этих общих полей описано в разделе [Общие поля Listener](./listeners/index.md).

## Типы Listener {#listener-types}

### [HTTP](./listeners/http.md)

### [SOCKS](./listeners/socks.md)

### [Mixed](./listeners/mixed.md)

### [Redirect](./listeners/redirect.md)

### [TProxy](./listeners/tproxy.md)

### [Tunnel](./listeners/tunnel.md)

### [Shadowsocks](./listeners/ss.md)

### [VMess](./listeners/vmess.md)

### [VLESS](./listeners/vless.md)

### [Trojan](./listeners/trojan.md)

### [AnyTLS](./listeners/anytls.md)

### [Snell](./listeners/snell.md)

### [Mieru](./listeners/mieru.md)

### [TUIC v4](./listeners/tuic-v4.md)

### [TUIC v5](./listeners/tuic-v5.md)

### [Hysteria2](./listeners/hysteria2.md)

### [Hysteria2 Realm](./listeners/hysteria2-realm.md)

### [ShadowQUIC](./listeners/shadowquic.md)

Верхнеуровневый `tunnels` задаёт проброс портов; подробнее см. [Tunnel](../tunnels.md).

## Быстрые варианты {#shortcuts}

`ss-config`, `vmess-config` и `tuic-server` дают более короткий способ создать соответствующие входящие подключения; трафик, поступающий в эти точки входа, обрабатывается по настроенному `mode`, как и в других входящих подключениях.

### ss-config

`ss-config` принимает однострочный URL вида `scheme://пользователь:ключ@адрес-прослушивания:порт`. После `@` можно перечислить несколько адресов прослушивания через запятую; «пользователь» здесь на самом деле является методом шифрования, а «ключ» — паролем.

### vmess-config

`vmess-config` использует ту же форму URL `scheme://пользователь:ключ@адрес-прослушивания:порт`, и адреса прослушивания также можно записать через запятую; здесь «пользователь» — это имя пользователя, а «ключ» — UUID.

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
  certificate: ./server.crt
  private-key: ./server.key
  congestion-controller: bbr
  # cwnd: 0 # начальное окно перегрузки BBR (пакеты), 0 — значение по умолчанию 32
  max-idle-time: 15000
  authentication-timeout: 1000
  alpn:
    - h3
  max-udp-relay-packet-size: 1500
```
### tuic-server


`tuic-server` поддерживает поля `enable`, `listen`, `token`, `users`, `certificate`, `private-key`, `congestion-controller`, `cwnd`, `max-idle-time`, `authentication-timeout`, `alpn` и `max-udp-relay-packet-size`.
Он не принимает `client-auth-type`, `client-auth-cert`, `bbr-profile` и `mux-option`; кроме того, если `enable: true`, а `ech-key` непустой, вся точка входа `tuic-server` пропускается.

Эта точка входа создаётся только при `enable: true`; если `enable` равен `false` или опущен, она остаётся закрытой.
