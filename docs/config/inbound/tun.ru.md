# TUN

```{.yaml linenums="1"}
tun:
  enable: true
  device: utun0
  mtu: 9000
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - any:53
  route-address:
    - 0.0.0.0/1
    - 128.0.0.0/1
    - "::/1"
    - "8000::/1"
  route-exclude-address:
    - 192.168.0.0/16
    - fc00::/7
  # congestion-controller: cubic # cubic / reno / bbr, по умолчанию cubic
  # udp-timeout: 300
  # disable-icmp-forwarding: false
  # include-interface: [eth0]
  # exclude-interface: [eth1]
  # include-uid: [0]
  # exclude-uid: [1000]
  # exclude-src-port: [53]
  # exclude-dst-port: [53]
```

TUN требует разрешений, необходимых на платформе для создания устройства и изменения маршрутов.
ICMP echo пересылается; возвращаются только echo-ответы.

## enable

Включить TUN; по умолчанию `false`.

## device

Имя интерфейса TUN; по умолчанию назначается системой. В macOS можно использовать только `utun` с цифрой, например `utun0`.

## mtu

Максимальный размер передаваемого блока; по умолчанию `9000`.

## auto-route

Автоматически настраивать глобальные маршруты, чтобы весь трафик шёл через интерфейс TUN; по умолчанию `true`.
При включении на настольных платформах TUN также становится системным DNS-резолвером.

## auto-detect-interface

Автоматически выбирать исходящий интерфейс; по умолчанию `true`.

## strict-route

Применять строгие правила маршрутизации при включённом `auto-route`; по умолчанию `false`.

*В Linux*: делает семейства адресов, не обслуживаемые TUN, недоступными, предотвращая утечку адресов.

*В Windows*: добавляет правила брандмауэра, разрешающие этот процесс и интерфейс TUN и блокирующие порт 53 на остальных интерфейсах; если у TUN нет адреса IPv6, IPv6 блокируется (кроме обнаружения соседей).

*В macOS*: не действует.

## dns-hijack

Список перехвата DNS; по умолчанию `[0.0.0.0:53]`.
Совпавшие соединения (UDP и TCP) передаются внутреннему модулю [DNS](../dns/index.md).

Каждая запись — `адрес:порт`; `any:53` означает порт 53 на любом адресе.
Можно указать префикс протокола, например `tcp://any:53`. Префикс не меняет область перехвата; перехватываются и UDP, и TCP.

* В macOS / Windows запросы к DNS-серверу локальной сети идут напрямую через интерфейс локальной сети и не попадают в TUN, поэтому `dns-hijack` на них не действует
* Частный DNS в Android использует DNS-over-TLS (порт 853) и не проходит сопоставление `dns-hijack` по порту 53

## route-address

При включённом `auto-route` маршрутизировать пользовательские подсети вместо маршрута по умолчанию. Список CIDR.

## route-exclude-address

При включённом `auto-route` исключать пользовательские подсети. Список CIDR.

Старые написания `inet4-route-address`, `inet6-route-address`, `inet4-route-exclude-address` и `inet6-route-exclude-address` по-прежнему работают.
Их записи добавляются в соответствующие списки `route-address` / `route-exclude-address`.

## congestion-controller

Алгоритм управления перегрузкой TCP внутри TUN; одно из `cubic/reno/bbr`, по умолчанию `cubic`.

## udp-timeout

Время истечения UDP NAT в секундах; по умолчанию `300`.

## disable-icmp-forwarding

Отключить пересылку ICMP; по умолчанию `false`.

## include-interface / exclude-interface

`include-interface` ограничивает маршрутизируемые интерфейсы; `exclude-interface` исключает интерфейсы из маршрутизации.
По умолчанию ни одно не ограничивает; при непустом `include-interface` `exclude-interface` игнорируется.
Только Linux, требуется `auto-route`.

## include-uid / exclude-uid

`include-uid` маршрутизирует только трафик перечисленных пользователей; `exclude-uid` исключает перечисленных пользователей.
По умолчанию ни одно не ограничивает.

!!! note ""
    Правила UID поддерживаются только в Linux и требуют `auto-route`.

## exclude-src-port / exclude-dst-port

Исключать трафик из маршрутизации TUN по порту источника или назначения.
Списки номеров портов; по умолчанию ни один не ограничивает.
Только Linux, требуется `auto-route`.
