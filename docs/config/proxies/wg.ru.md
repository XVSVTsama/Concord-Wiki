# WireGuard

## peer



```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  private-key: <客户端私钥，base64>
  server: wg.example.com
  port: 51820
  ip: 10.0.0.2
  ipv6: fd00::2
  public-key: <服务端公钥，base64>
  # pre-shared-key: <预共享密钥，base64>
  # reserved: [1, 2, 3]  # 字符串格式也是合法的
  # persistent-keepalive: 0
  # ip-stack:
  #   congestion-controller: cubic
  # refresh-server-ip-interval: 0
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
  # 如果存在则开启AmneziaWG功能
  # amnezia-wg-option:
  #   version: 3        # 3 为 V3，其余为 Legacy，只分两档
  #   jc: 5
  #   jmin: 500
  #   jmax: 501
  #   s1: 30
  #   s2: 40
  #   s3: 50
  #   s4: 8
  #   h1: 123456        # 单值或范围，如 123456-123999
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
  #   header-protection-key: <base64，32 字节>  # V3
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



Если нужно настроить несколько peer, в каждом peer необходимо указать `allowed-ips`, и они должны различаться. В этом случае верхнеуровневые поля `server`, `port`, `public-key`, `pre-shared-key` игнорируются.

Заданный на верхнем уровне `reserved` служит значением по умолчанию для тех peer, у которых собственный `reserved` не указан; `private-key` по-прежнему задаётся только на верхнем уровне.

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  ip: 10.0.0.2
  ipv6: fd00::2
  private-key: <客户端私钥，base64>
  peers:
    - server: wg.example.com
      port: 51820
      public-key: <服务端公钥，base64>
      allowed-ips: ['0.0.0.0/0']
      # pre-shared-key: <预共享密钥，base64>
      # reserved: [1, 2, 3]  # 字符串格式也是合法的
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
```

[Общие поля](./index.md)

### ip

IPv4-адрес, который это устройство использует в сети WireGuard.

### ipv6

IPv6-адрес, который это устройство использует в сети WireGuard.

### private-key

Закрытый ключ WireGuard клиента в кодировке base64.

### public-key

Открытый ключ WireGuard сервера в кодировке base64.

### allowed-ips

Ограничивает IP-диапазоны, которые могут передаваться через этот peer (массив строк). При записи с `peers` поле обязательно для каждого peer; в упрощённой записи `allowed-ips` на верхнем уровне не указывается, а маршрутизацию определяют правила.

### pre-shared-key

Общий ключ, заранее согласованный обеими сторонами.

### reserved

Значение зарезервированного поля пакета WireGuard; требуется для некоторых узлов WARP.

### persistent-keepalive

Периодически отправляет пакеты для поддержания соединения, единица — секунды, по умолчанию `0` (не отправляются).

### ip-stack

Настройки стека IP-протоколов.

#### ip-stack.congestion-controller

Алгоритм управления перегрузкой для TCP в туннеле: допустимые значения `cubic`, `reno`, `bbr`, по умолчанию `cubic`; при указании `bbr3` фактически используется `cubic`.

### mtu

MTU туннеля, по умолчанию `1408`; допустимый диапазон — 1280–65495, значения за его пределами обрезаются до границы.

### refresh-server-ip-interval

Интервал в секундах, через который заново разрешается доменное имя `server` у peer и обновляется адрес конечной точки; по умолчанию `0` секунд (не обновляется).

### amnezia-wg-option

При `version` равном `3` используется V3, а все остальные значения относятся к Legacy — всего два варианта. Поля см. в примере выше: `jc`, `jmin`, `jmax`, `s1`–`s4`, `h1`–`h4`, `i1`–`i5` есть в обоих вариантах; `j1`–`j3` и `itime` относятся только к Legacy и отсутствуют в V3; `header-protection-key`, `content-padding-addition`, `rekey-after-time`, `rekey-timeout`, `reject-after-time`, `keepalive-timeout`, `max-handshake-attempts`, `random-trailers`, `disable-cookies` относятся к V3. Если эти параметры не изменяют фактический сетевой формат, узел работает как обычный WireGuard.

### remote-dns-resolve

После включения целевые доменные имена разрешаются через DNS-серверы `dns` внутри туннеля; по умолчанию отключено.

### dns

DNS-серверы для удалённого разрешения (массив строк); действуют при `remote-dns-resolve: true`.

Принимаются только обычные адреса UDP/TCP-серверов (IP без порта, `IP:порт`, `udp://` и `tcp://`); остальные элементы пропускаются с предупреждением, а если не остаётся ни одного пригодного сервера, узел отклоняется.
