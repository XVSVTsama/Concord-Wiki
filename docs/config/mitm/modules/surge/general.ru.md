# Общие настройки {#general}

Раздел `[General]` содержит глобальные параметры, такие как DNS, обход системного прокси и Surge VIF. Регистр имён ключей не важен; ключи, отсутствующие в модуле, продолжают использовать текущие значения из конфигурации.

```text
[General]
dns-server = 223.5.5.5, system
encrypted-dns-server = https://dns.example/dns-query
skip-proxy = localhost, *.local
always-real-ip = *.example.com
tun-excluded-routes = 192.168.0.0/16
tun-included-routes = 10.0.0.0/8
```

Значения-списки в модуле можно пометить префиксом `%INSERT%`, чтобы вставить перед списком конфигурации, или `%APPEND%`, чтобы присоединить после него; если не указан ни один из них, список целиком заменяется содержимым модуля. `force-http-engine-hosts` и `tun-included-routes` не следуют этому правилу размещения: префикс не меняет их позицию, а значения просто накапливаются в порядке записи.

## DNS {#dns}

### `dns-server`

Группа обычных DNS-серверов через запятую; синтаксис элементов совпадает с `encrypted-dns-server`. Можно указывать IP-адреса, `IP:порт`, а также непосредственно `system`/`syslib` или адреса с протоколами `udp://`, `tcp://`, `tls://`, `https://`, `http://`, `quic://`, `dhcp://`, `rcode://`, `h3://`; после `://` у адреса с протоколом должно быть содержимое. Системный DNS записывается только голыми `system` или `syslib` и при чтении преобразуется в `system://`.

```text
dns-server = 223.5.5.5, 223.5.5.5:5353, system, https://dns.example/dns-query
```

Если модуль объявляет только этот ключ, эти серверы объединяются с `dns.nameserver` конфигурации по меткам `%INSERT%`/`%APPEND%`. Когда присутствуют оба ключа, содержимое `dns.nameserver` целиком берётся из `encrypted-dns-server`, а элементы `dns-server` в виде чистого IP и форм `system`/`syslib` попадают в `dns.default-nameserver` конфигурации, тогда как URL-формы исключаются. Незаписанные списки остаются без изменений.

### `encrypted-dns-server`

Группа адресов зашифрованного DNS; синтаксис по-прежнему совпадает с `dns-server`; распространённые протоколы: `https://`, `h3://`, `quic://`, `tls://`, `tcp://` и т. п.

```text
encrypted-dns-server = https://dns.example/dns-query
```

Когда в модуле также записан `dns-server`, итоговый `dns.nameserver` использует только серверы, перечисленные в этом ключе.

## Часто используемые сетевые ключи {#network}

| Ключ | Действие |
| --- | --- |
| `skip-proxy` | Объявляет домены, адреса или CIDR, не проходящие через системный прокси; результат записывается в `bypass-domain` |
| `always-real-ip` | Для совпавших хостов возвращает реальный адрес, а не fake IP; результат записывается в `dns.fake-ip-filter` |
| `tun-excluded-routes` | Исключает IPv4/IPv6 CIDR из маршрутов; результат записывается в `route-exclude-address` |
| `tun-included-routes` | Включает указанные IPv4/IPv6 CIDR в маршруты; результат записывается в `route-address` |
| `force-http-engine-hosts` | Разобранные хосты записываются в `force-http-hostname` представления модуля, чтобы хост мог их просмотреть и решить; ядро во время работы напрямую их не использует |

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
force-http-engine-hosts = api.example.com:8080
```

`skip-proxy` настраивает только список обхода системного прокси и не равнозначен передаче трафика политике прямого соединения. Область действия `tun-included-routes` и `tun-excluded-routes` также ограничена трафиком VIF.