# WireGuard

## Упрощённая форма

Если пир (peer) только один, можно использовать упрощённую форму.

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  private-key: <закрытый-ключ-клиента-base64>
  server: wg.example.com
  port: 51820
  ip: 10.0.0.2
  ipv6: fd00::2
  public-key: <открытый-ключ-сервера-base64>
  # pre-shared-key: <предварительно-общий-ключ-base64>
  # reserved: [1, 2, 3]  # строковый формат также допустим
  # persistent-keepalive: 0
  # ip-stack:
  #   congestion-controller: cubic
  # refresh-server-ip-interval: 0
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # идентификатор исходящего прокси. Если значение не пусто, соединение выполняется через указанный proxy/proxy-group
  # remote-dns-resolve: true # принудительное удалённое разрешение DNS; по умолчанию false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # действует только при remote-dns-resolve: true
  # при наличии включает AmneziaWG
  # amnezia-wg-option:
  #   version: 2                                        # 3 означает v3, остальные значения — старая версия
  #   jc: 5                                             # AmneziaWG v1.0+
  #   jmin: 500                                         # AmneziaWG v1.0+
  #   jmax: 501                                         # AmneziaWG v1.0+
  #   s1: 30                                            # AmneziaWG v1.0+
  #   s2: 40                                            # AmneziaWG v1.0+
  #   s3: 50                                            # AmneziaWG v1.5+
  #   s4: 8                                             # AmneziaWG v1.5+
  #   h1: 123456                                        # AmneziaWG v1.0/v1.5 поддерживают только одно значение; v2+ также поддерживает диапазоны
  #   h2: 67543                                         # AmneziaWG v1.0/v1.5 поддерживают только одно значение; v2+ также поддерживает диапазоны
  #   h3: 123123                                        # AmneziaWG v1.0/v1.5 поддерживают только одно значение; v2+ также поддерживает диапазоны
  #   h4: 32345                                         # AmneziaWG v1.0/v1.5 поддерживают только одно значение; v2+ также поддерживает диапазоны
  #   i1: <b 0xf6ab3267fa><b 0xf6ab><t><r 10>           # AmneziaWG v1.5+
  #   i2: <b 0xf6ab3267fa><r 100>                       # AmneziaWG v1.5+
  #   i3: ""                                            # AmneziaWG v1.5+
  #   i4: ""                                            # AmneziaWG v1.5+
  #   i5: ""                                            # AmneziaWG v1.5+
  #   j1: <b 0xffffffff><c><b 0xf6ab><t><r 10>          # только AmneziaWG v1.5 (удалено в v2+)
  #   j2: <c><b 0xf6ab><t><wt 1000>                     # только AmneziaWG v1.5 (удалено в v2+)
  #   j3: <t><b 0xf6ab><c><r 10>                        # только AmneziaWG v1.5 (удалено в v2+)
  #   itime: 60                                         # только AmneziaWG v1.5 (удалено в v2+)
  #   header-protection-key: >-                         # AmneziaWG v3+
  #     MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=
  #   random-trailers: true                             # AmneziaWG v3.1+, действует только для сообщений рукопожатия

```

## Полная форма

Полная форма позволяет указать несколько пиров (peer).

При нескольких пирах каждый пир должен указывать `allowed-ips` для различения. В этом случае поля верхнего уровня `server`, `port`, `public-key` и `pre-shared-key` больше не действуют.

Поле `reserved` верхнего уровня служит значением по умолчанию для пиров, где оно не указано; `private-key` по-прежнему указывается на верхнем уровне.

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  ip: 10.0.0.2
  ipv6: fd00::2
  private-key: <закрытый-ключ-клиента-base64>
  peers:
    - server: wg.example.com
      port: 51820
      public-key: <открытый-ключ-сервера-base64>
      allowed-ips: ['0.0.0.0/0']
      # pre-shared-key: <предварительно-общий-ключ-base64>
      # reserved: [1, 2, 3]  # строковый формат также допустим
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # идентификатор исходящего прокси. Если значение не пусто, соединение выполняется через указанный proxy/proxy-group
  # remote-dns-resolve: true # принудительное удалённое разрешение DNS; по умолчанию false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # действует только при remote-dns-resolve: true
```

[Общие поля](./index.md)

### ip

Адрес IPv4, используемый этим хостом в сети WireGuard.

### ipv6

Адрес IPv6, используемый этим хостом в сети WireGuard.

### private-key

Закрытый ключ клиента WireGuard в кодировке base64.

Пару пригодных открытого и закрытого ключей можно сгенерировать командой `wg genkey | tee privatekey | wg pubkey > publickey`.

### public-key

Открытый ключ сервера WireGuard в кодировке base64.

### allowed-ips

Диапазоны IP, пересылаемые через этот пир (peer) (массив строк). В форме `peers` каждый пир должен указывать это поле; в упрощённой форме `allowed-ips` верхнего уровня не указывается, и решение принимают правила маршрутизации.

### pre-shared-key

Предварительно общий ключ.

### reserved

Значение зарезервированного поля протокола WireGuard. Некоторым узлам WARP оно требуется.

### persistent-keepalive

Периодически отправляет пакеты поддержания активности для сохранения соединения. По умолчанию: `0` секунд (не отправляются).

### ip-stack

Конфигурация IP-стека.

#### ip-stack.congestion-controller

Алгоритм контроля перегрузки TCP внутри туннеля: `cubic`, `reno` или `bbr`. По умолчанию: `cubic`. Значение `bbr3` работает как `cubic`.

### mtu

MTU. По умолчанию: `1408`. Диапазон 1280–65495; значения вне диапазона ограничиваются границами.

### refresh-server-ip-interval

Периодически повторно разрешает домен `server` пира (peer) и обновляет адрес конечной точки. По умолчанию: `0` секунд (без обновления).

### amnezia-wg-option

Указание этого поля включает обфускацию AmneziaWG. Поля см. в комментариях к примеру выше: `version`, `jc`/`jmin`/`jmax`, `s1`–`s4`, `h1`–`h4`, `i1`–`i5`, `j1`–`j3`, `itime`, `header-protection-key` и др.


### remote-dns-resolve

Когда включено, целевые домены разрешаются через серверы `dns` внутри туннеля. По умолчанию отключено.

### dns

Серверы DNS для удалённого разрешения (массив строк); действует при `remote-dns-resolve: true`.

Принимаются только обычные серверы UDP/TCP: голый IP, IP:порт или адрес `udp://`/`tcp://`.

## Перевод из стандартного файла конфигурации WireGuard

Предположим, имеется стандартный файл конфигурации WireGuard следующего вида:

```ini
[Interface]
Address = <локальный-IP-туннеля>
ListenPort = <локальный-порт-прослушивания>
PrivateKey = <локальный-закрытый-ключ>
DNS = <используемый-DNS>
MTU = <заданный-MTU>

[Peer]
AllowedIPs = <пересылаемые-диапазоны-IP>
Endpoint = <удалённый-адрес>:<удалённый-порт>
PublicKey = <удалённый-открытый-ключ>
```

Соответствующая конфигурация узла:

```{.yaml linenums="1"}
- name: "wg"
  type: wireguard
  ip: <локальный-IPv4-туннеля>
  ipv6: <локальный-IPv6-туннеля>  # удалите, если адреса IPv6 нет
  private-key: <локальный-закрытый-ключ>
  peers:
    - server: <удалённый-адрес>
      port: <удалённый-порт>
      public-key: <удалённый-открытый-ключ>
      allowed-ips: ['0.0.0.0/0']     # раздельная маршрутизация выполняется правилами
      # reserved: [1, 2, 3]        # заполните при необходимости
  udp: true
  mtu: <заданный-MTU>               # установите при необходимости; удалите, если не нужно
  remote-dns-resolve: true    # установите при необходимости; удалите, если не нужно
  dns: <используемый-DNS>             # установите при необходимости; удалите, если не нужно
```
