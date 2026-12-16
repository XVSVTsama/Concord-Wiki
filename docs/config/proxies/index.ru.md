---
description: "Общие поля исходящих прокси Concord: общие параметры узлов и ссылки на страницы протоколов (Shadowsocks, VMess, VLESS, Trojan, Hysteria2, WireGuard и другие)."
---

# Общие поля

Прокси-узлы, задаются массивом. Эта страница описывает общие поля; поля конкретных протоколов см. на страницах соответствующих протоколов. Если на странице протокола указано иначе, приоритет у неё.

```{.yaml linenums="1"}
proxies:
- name: "ss"
  type: ss
  server: server
  port: 443
  cipher: aes-128-gcm
  password: "password"
  ip-version: ipv4
  udp: true
  interface-name: eth0
  routing-mark: 1234
  tfo: false
  mptcp: false
  dialer-proxy: ss1
  smux:
    enabled: true
    protocol: smux
    max-connections: 4
    min-streams: 4
    max-streams: 0
    statistic: false
    only-tcp: false
    padding: true
    brutal-opts:
      enabled: true
      up: 50
      down: 100
```

## Типы узлов {#节点类型}

| `type` | Описание |
|---|---|
| `direct` | [Прямое соединение](./direct.md) |
| `reject` | Отклонение соединения, см. [Встроенные исходящие](./built-in.md) |
| `dns` | [Исходящий DNS](./dns.md) |
| `rematch` | [Повторное сопоставление правил](./rematch.md) |
| `ss` | [Shadowsocks](./ss.md) |
| `ssr` | [ShadowsocksR](./ssr.md) |
| `vmess` | [VMess](./vmess.md) |
| `vless` | [VLESS](./vless.md) |
| `trojan` | [Trojan](./trojan.md) |
| `anytls` | [AnyTLS](./anytls.md) |
| `snell` | [Snell](./snell.md) |
| `mieru` | [mieru](./mieru.md) |
| `hysteria` | [Hysteria](./hysteria.md) |
| `hysteria2` | [Hysteria2](./hysteria2.md) |
| `tuic` | [TUIC](./tuic.md) |
| `shadowquic` | [ShadowQUIC](./shadowquic.md) |
| `wireguard` | [WireGuard](./wg.md) |
| `masque` | [MASQUE](./masque.md) |
| `openvpn` | [OpenVPN](./openvpn.md) |
| `ssh` | [SSH](./ssh.md) |
| `socks5` | [SOCKS5](./socks.md) |
| `http` | [HTTP](./http.md) |
| `naive` | [NaiveProxy](./naive.md) |
| `gost-relay` | [Gost relay](./gost-relay.md) |

Поля, связанные с TLS, см. в разделе [Конфигурация TLS](./tls.md), поля транспортного уровня `network` — в разделе [Конфигурация транспортного уровня](./transport.md).

## name

Обязательно. Имя прокси; не должно повторяться.

## type

Обязательно. Тип прокси-узла; значения см. в таблице выше.

## server

Сервер прокси-узла (доменное имя или IP). Обязательно для всех протоколов, кроме `direct`, `reject`, `dns` и `rematch`.

Если `wireguard` использует форму `peers`, поле заполняется внутри каждого peer.

## port

Порт прокси-узла. Обязательно для всех протоколов, кроме `direct`, `reject`, `dns` и `rematch`.

`hysteria` и `hysteria2` могут вместо этого использовать диапазон переключения портов `ports`, а `mieru` — `port-range`. Если `wireguard` использует форму `peers`, поле заполняется внутри каждого peer.

## ip-version

Версия IP, используемая для исходящих соединений. Если сервер узла задан доменным именем, влияет на версию IP при разрешении его адреса.

Возможные значения: `dual`/`ipv4`/`ipv6`/`ipv4-prefer`/`ipv6-prefer`. По умолчанию: `dual`.

* `ipv4`: использовать только IPv4
* `ipv6`: использовать только IPv6
* `ipv4-prefer`: предпочтение IPv4. Для TCP — разрешение dual-stack и параллельные соединения с предпочтением IPv4; для UDP — разрешение dual-stack, берётся первый адрес IPv4
* `ipv6-prefer`: предпочтение IPv6. Для TCP — разрешение dual-stack и параллельные соединения с предпочтением IPv6; для UDP — разрешение dual-stack, берётся первый адрес IPv6

## udp

Разрешён ли UDP через прокси. По умолчанию отключено.

Для `direct`, `hysteria`, `hysteria2`, `tuic`, `shadowquic` и `openvpn` UDP включён по умолчанию, заполнять не нужно.

`http` и `ssh` поддерживают только TCP.

## interface-name

Задаёт исходящий интерфейс, к которому привязан узел; соединения устанавливаются с этого интерфейса.

## routing-mark

Метка маршрутизации, добавляемая при установлении соединения узлом.

## tfo

Включает TCP Fast Open. Действует только для TCP-соединений, по умолчанию отключено. В Windows заполнение поля не даёт эффекта.

## mptcp

Включает Multipath TCP. Действует только для TCP-соединений, по умолчанию отключено.

## dialer-proxy

Задаёт, что текущий узел устанавливает сетевое соединение через `dialer-proxy`. Значение — `name` [группы прокси](../proxy-groups/index.md) или исходящего прокси; использование см. в разделе [dialer-proxy](./dialer-proxy.md).

## smux

Мультиплексирование sing-mux, только для протоколов с TCP-транспортом.

### smux.enabled

Включает мультиплексирование. По умолчанию отключено.

### smux.protocol

Протокол мультиплексирования. Возможные значения: `smux`/`yamux`/`h2mux`. По умолчанию: `h2mux`.

### smux.max-connections

Максимальное число базовых соединений.

Конфликтует с `max-streams`; выбирается одно из двух.

### smux.min-streams

Минимальное число мультиплексированных потоков в соединении перед открытием нового соединения.

Конфликтует с `max-streams`.

### smux.max-streams

Максимальное число мультиплексированных потоков в соединении перед открытием нового соединения.

Конфликтует с `max-connections` и `min-streams`.

### smux.statistic

Показывает базовые соединения в панели, чтобы их было удобно прерывать. По умолчанию отключено.

### smux.only-tcp

Разрешает только TCP. При включении smux не действует на UDP, и UDP идёт через собственный UDP-транспорт узла. По умолчанию отключено.

### smux.padding

Включает дополнение (padding). По умолчанию отключено.

### smux.brutal-opts

Настройки TCP Brutal.

#### smux.brutal-opts.enabled

Включает согласование контроля перегрузки TCP Brutal; сервер по нему управляет скоростью отправки. По умолчанию отключено.

#### smux.brutal-opts.up/down

Пропускная способность загрузки и скачивания, по умолчанию в Мбит/с.
