# WireGuard

## peer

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
  #   version: 3        # 3 — V3, остальное — Legacy; только два варианта
  #   jc: 5
  #   jmin: 500
  #   jmax: 501
  #   s1: 30
  #   s2: 40
  #   s3: 50
  #   s4: 8
  #   h1: 123456        # одно значение или диапазон, например 123456-123999
  #   h2: 67543
  #   h3: 123123
  #   h4: 32345
  #   i1: <b 0xf6ab3267fa><b 0xf6ab><t><r 10>
  #   i2: <b 0xf6ab3267fa><r 100>
  #   i3: ""
  #   i4: ""
  #   i5: ""
  #   j1: <b 0xffffffff><c><b 0xf6ab><t><r 10>  # Legacy
  #   j2: <c><b 0xf6ab><t><wt 1000>             # Legacy
  #   j3: <t><b 0xf6ab><c><r 10>                # Legacy
  #   itime: 60                                 # Legacy
  #   header-protection-key: <base64, 32 байта>  # V3
  #   content-padding-addition: "0-100"         # V3
  #   rekey-after-time: "100-120"               # V3
  #   rekey-timeout: "5-10"                     # V3
  #   reject-after-time: "170-190"              # V3
  #   keepalive-timeout: "10-20"                # V3
  #   max-handshake-attempts: "15-20"           # V3
  #   random-trailers: true                     # V3
  #   disable-cookies: true                     # V3

```

## peers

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

`version: 3` — V3, остальное — Legacy; только два варианта. Поля см. в примере выше: `jc`/`jmin`/`jmax`, `s1`–`s4`, `h1`–`h4` и `i1`–`i5` общие; `j1`–`j3` и `itime` относятся к Legacy и не входят в V3; `header-protection-key`, `content-padding-addition`, `rekey-after-time`, `rekey-timeout`, `reject-after-time`, `keepalive-timeout`, `max-handshake-attempts`, `random-trailers` и `disable-cookies` относятся к V3. Параметры, не меняющие формат на проводе, работают как обычный WireGuard.

### remote-dns-resolve

Когда включено, целевые домены разрешаются через серверы `dns` внутри туннеля. По умолчанию отключено.

### dns

Серверы DNS для удалённого разрешения (массив строк); действует при `remote-dns-resolve: true`.

Принимаются только обычные серверы UDP/TCP: голый IP, IP:порт или адрес `udp://`/`tcp://`.

