---
description: "Полный пример конфигурации Concord: аннотированный набор всех разделов и полей конфигурации."
---

# Полный пример

Аннотированная конфигурация со всеми полями: верхний уровень, DNS, TUN, входящие, исходящие, группы прокси, наборы, правила, сниффинг, MITM, Mesh и все остальные разделы даны по полям, в комментариях указаны назначение, значения и значения по умолчанию. Специфичные поля узлов каждого протокола и входящих каждого типа см. на их страницах; для каждого типа в примере приведён один общий узел.

```yaml
# ===== Верхний уровень: порты и входящие =====
mixed-port: 7890        # смешанный входящий порт HTTP и SOCKS, по умолчанию 0 (выключен)
# port: 7891            # входящий порт HTTP-прокси, по умолчанию 0
# socks-port: 7892      # входящий порт SOCKS-прокси, по умолчанию 0
# redir-port: 7893      # входящий порт redirect, по умолчанию 0
# tproxy-port: 7894     # входящий порт TProxy, по умолчанию 0
allow-lan: false        # разрешить устройствам локальной сети доступ через порты прокси, по умолчанию false
bind-address: '*'       # адрес привязки, по умолчанию * (все адреса), можно указать один IP
lan-allowed-ips:        # проверяется всегда для подключений к прокси-портам (включая loopback при allow-lan: false), по умолчанию 0.0.0.0/0 и ::/0
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []  # запрещённые подсети, чёрный список в приоритете, по умолчанию пусто
authentication: []      # проверка пользователей на входящих, каждая запись имя:пароль, по умолчанию пусто
skip-auth-prefixes: []  # подсети без проверки, каждая с длиной префикса, по умолчанию пусто

# ===== Верхний уровень: работа =====
mode: rule              # rule — по правилам / global — всё через прокси / direct — всё напрямую, по умолчанию rule
log-level: info         # silent/error/warning/info/debug, по умолчанию info
ipv6: true              # принимать трафик IPv6, по умолчанию true
keep-alive-idle: 0      # макс. простой TCP Keep Alive в секундах, по умолчанию 0 (как 300 секунд)
keep-alive-interval: 0  # интервал пакетов Keep Alive в секундах, по умолчанию 0 (как 75 секунд)
disable-keep-alive: false # отключить Keep Alive, по умолчанию false; на Android всегда выключен
find-process-mode: strict # always/strict/off — сопоставление процессов, по умолчанию strict
unified-delay: false    # единая задержка (учёт RTT, убирает разницу рукопожатий), по умолчанию false
tcp-concurrent: false   # параллельные TCP-подключения ко всем IP, берётся быстрейший, по умолчанию false
interface-name: ''      # имя исходящего интерфейса, по умолчанию пусто (выбор системы)
routing-mark: 0         # метка маршрутизации исходящих в Linux, по умолчанию 0
global-ua: clash.meta/1.10.0 # UA загрузки внешних ресурсов, по умолчанию clash.meta/1.10.0
etag-support: true      # HTTP-обновления провайдеров прокси и правил используют ETag-условные запросы, по умолчанию true

# ===== Внешнее управление (API) =====
external-controller: 127.0.0.1:9090 # адрес прослушивания API, по умолчанию пусто (не слушает)
secret: ''              # ключ доступа к API (Bearer), по умолчанию пусто
external-controller-cors:
  allow-origins: ['*']  # разрешённые источники CORS, по умолчанию ['*']
  allow-private-network: true # разрешить источники из частных сетей, по умолчанию true
# external-ui: ''       # необязательный каталог статики панели внутри домашнего каталога, по умолчанию пусто (не отдаётся)
# external-ui-name: ''  # относительное имя, проверяемое на пребывание внутри external-ui; не меняет отдаваемый каталог

# ===== Кэш =====
profile:
  store-selected: true  # хранить выбор групп для восстановления, по умолчанию true
  store-fake-ip: false  # хранить таблицу сопоставлений fake-ip, по умолчанию false

# ===== Пользовательский CA для TLS =====
tls:
  custom-certificates: [] # список текстов сертификатов PEM, добавляются в доверенные корни исходящего TLS, по умолчанию пусто

# ===== Данные Geo =====
geo-auto-update: false  # автообновление данных Geo, по умолчанию false
geo-update-interval: 24 # интервал обновления (часы), по умолчанию 24, 0 — не обновлять
geox-url:               # адреса загрузки Geo, по умолчанию следующие
  mmdb: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb
  asn: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb
  geosite: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat

# ===== Сторожевой таймер памяти (новое в Concord) =====
memory-watchdog: false  # включить сторожевой таймер, по умолчанию false
memory-limit: 0         # фиксированный предел памяти (байты), по умолчанию 0 (не задан)
memory-safety-margin: 0 # запас безопасности (байты), по умолчанию 0
memory-report-only: false # режим только отчёта, по умолчанию false

# ===== Экспериментальное =====
experimental:
  dialer-ip4p-convert: false # сначала восстанавливать адрес IP4P, затем подключаться, по умолчанию false

# ===== hosts: статические сопоставления доменов =====
hosts:
  example.com: 127.0.0.1        # один IP
  '*.example.org': [127.0.0.1]  # подстановочный знак одного уровня поддоменов, значение может быть массивом IP
  # '+.example.net': 127.0.0.1  # сам домен и все поддомены
  # alias.example.com: example.com # псевдоним, следует запросу целевого домена

# ===== DNS =====
dns:
  enable: true          # включить встроенный DNS, по умолчанию false; при включении nameserver не должен быть пуст
  cache-algorithm: lru  # алгоритм кэша, lru/arc, по умолчанию lru
  cache-max-size: 0     # размер кэша (записей), по умолчанию 0 (4096)
  prefer-h3: false      # предпочитать HTTP/3 для DoH, по умолчанию false
  listen: ''            # прослушивание DNS-сервера адрес:порт, по умолчанию пусто (не слушает)
  listen-routing-mark: 0 # метка маршрутизации сокета прослушивания DNS, по умолчанию 0
  ipv6: false           # разрешать IPv6 (AAAA), по умолчанию false, также нужен верхний ipv6
  ipv6-timeout: 100     # миллисекунды ожидания результата AAAA, по умолчанию 100
  enhanced-mode: fake-ip # normal/fake-ip/redir-host, по умолчанию redir-host
  fake-ip-range: 198.18.0.1/16 # диапазон fake-ip IPv4, по умолчанию 198.18.0.1/16
  # fake-ip-range6: fdfe:dcba:9876::1/64 # диапазон fake-ip IPv6, по умолчанию пусто
  fake-ip-filter-mode: blacklist # blacklist/whitelist/rule, по умолчанию blacklist
  fake-ip-filter:       # домены, которым не выдаётся fake-ip
    - '*.lan'
    - '*.local'
  fake-ip-ttl: 1        # TTL ответа fake-ip (секунды), по умолчанию 1
  use-hosts: true       # отвечать по конфигурации hosts, по умолчанию true
  use-system-hosts: true # запрашивать системный hosts, по умолчанию true
  append-system: false  # добавлять system:// в конец nameserver, по умолчанию false
  respect-rules: false  # подключения DNS соблюдают правила маршрутизации, по умолчанию false; при включении нужен proxy-server-nameserver
  default-nameserver:   # DNS по умолчанию для разрешения доменов DNS-серверов, минимум один
    - 223.5.5.5
  nameserver:           # серверы разрешения по умолчанию
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver-policy:    # сервер по домену, при совпадении используется только эта запись
    '+.example.com': https://doh.pub/dns-query
    # 'geosite:cn': [https://doh.pub/dns-query]
    # 'rule-set:cn': [https://doh.pub/dns-query]
  fallback:             # резервные серверы разрешения
    - tls://8.8.8.8
  fallback-filter:      # фильтрация результатов fallback
    geoip: true         # фильтрация по GeoIP, по умолчанию false
    geoip-code: CN      # код страны, по умолчанию пусто
    geosite: [gfw]      # совпавшие geosite идут через fallback
    ipcidr: [240.0.0.0/4] # совпавшие подсети идут через fallback
    domain: ['+.google.com'] # совпавшие домены идут через fallback
  fallback-lazy-query: false # отложенный запрос fallback, по умолчанию false
  proxy-server-nameserver: # серверы разрешения доменов узлов, по умолчанию пусто (как nameserver)
    - https://doh.pub/dns-query
  proxy-server-nameserver-policy: {} # сервер по домену узла, действует только при непустом предыдущем поле
  direct-nameserver: [] # серверы разрешения для выхода direct, по умолчанию пусто (как nameserver)
  direct-nameserver-follow-policy: false # следует ли direct политике nameserver-policy, по умолчанию false
  # Адрес сервера может нести дополнительные параметры, напр. https://doh.pub/dns-query#h3=true, #skip-cert-verify=true,
  # #ecs=1.2.3.0/24, #disable-ipv6=true, см. страницу типов DNS

# ===== TUN =====
tun:
  enable: false         # включить TUN, по умолчанию false, нужны права платформы
  device: ''            # имя интерфейса, по умолчанию назначает система; на macOS только utun с цифрой
  mtu: 9000             # максимальный размер передачи, по умолчанию 9000
  auto-route: true      # автоматически направлять глобальный маршрут в TUN, по умолчанию true
  auto-detect-interface: true # автоматически выбирать выходной интерфейс, по умолчанию true
  strict-route: false   # строгая маршрутизация при auto-route, по умолчанию false
  dns-hijack: [any:53]  # список перехвата DNS, по умолчанию [0.0.0.0:53]
  route-address: []     # маршрутизировать только эти подсети вместо маршрута по умолчанию, по умолчанию пусто
  route-exclude-address: [] # исключать эти подсети, по умолчанию пусто
  congestion-controller: cubic # cubic/reno/bbr, по умолчанию cubic
  udp-timeout: 300      # срок истечения UDP NAT в секундах, по умолчанию 300
  disable-icmp-forwarding: false # отключить пересылку ICMP, по умолчанию false
  # include-interface: [eth0]  # маршрутизировать только эти интерфейсы
  # exclude-interface: [eth1]  # исключать эти интерфейсы
  # include-uid: [0]           # маршрутизировать только этих пользователей (Linux/Android)
  # exclude-uid: [1000]        # исключать этих пользователей
  # exclude-src-port: [53]     # исключать по порту источника
  # exclude-dst-port: [53]     # исключать по порту назначения
  auto-redirect: false  # только desktop Linux; автоматически перенаправлять TCP, нужен auto-route, по умолчанию false
  # auto-redirect-input-mark: 8227          # 0x2023, 0 — значение по умолчанию
  # auto-redirect-output-mark: 8228         # 0x2024, 0 — значение по умолчанию
  # auto-redirect-iproute2-fallback-rule-index: 32768 # 0 — значение по умолчанию
  # route-address-set: [cn]                 # имена ipcidr rule-provider, только режим nftables
  # route-exclude-address-set: [private]    # исключаемые имена ipcidr rule-provider
  # gso: false                             # на Linux offload всегда включён; false лишь пишет info-заметку

# ===== listeners: серверные входящие (общие поля, специфичные — на страницах типов) =====
listeners: []
# listeners:
#   - name: mixed-in    # имя, не должно повторяться
#     type: mixed       # http/socks/mixed/ss/vmess/vless/trojan/tuic/hysteria2 и др.
#     listen: 0.0.0.0   # адрес прослушивания
#     port: 7895        # порт прослушивания
#     routing-mark: 0   # метка маршрутизации
#     rule: sub-rule-name # имя совпавших подправил
#     proxy: DIRECT     # прямо указать исходящий, минуя правила

# ss-config: 'ss://aes-128-gcm:pass@0.0.0.0:8388' # точка входа конфигурации SS-сервера
# vmess-config: 'vmess://user:00000000-0000-0000-0000-000000000000@0.0.0.0:10086' # точка входа конфигурации VMess-сервера
# tuic-server: {enable: false, listen: 0.0.0.0:10443, token: [token], certificate: '', private-key: ''} # быстрый вход TUIC

# ===== tunnels: проброс портов =====
tunnels: []
# tunnels:
#   - network: [tcp, udp] # протоколы проброса
#     address: 127.0.0.1:8080 # локальный адрес прослушивания
#     target: example.com:80  # цель проброса
#     proxy: DIRECT       # пробрасывать через этот исходящий

# ===== Исходящие узлы (общие поля, специфичные для протокола — на страницах протоколов) =====
proxies:
  - name: node1          # имя, обязательно, не должно повторяться
    type: naive         # тип протокола, обязательно
    server: example.com # адрес сервера
    port: 443           # порт сервера
    username: user      # имя пользователя (naive)
    password: pass      # пароль (naive)
    sni: example.com    # TLS SNI
    ip-version: dual    # dual/ipv4/ipv6/ipv4-prefer/ipv6-prefer, по умолчанию dual
    udp: true           # поддержка UDP
    interface-name: ''  # привязка исходящего интерфейса, по умолчанию пусто
    routing-mark: 0     # метка маршрутизации, по умолчанию 0
    tfo: false          # TCP Fast Open, по умолчанию false
    mptcp: false        # Multipath TCP, по умолчанию false
    dialer-proxy: ''    # набирать через этот исходящий (цепочка прокси), по умолчанию пусто
    smux:               # мультиплексирование sing-mux
      enabled: false    # по умолчанию false
      protocol: h2mux   # h2mux/smux/yamux
      max-connections: 0
      min-streams: 0
      max-streams: 0
      statistic: false
      only-tcp: false
      padding: false
      # brutal-opts: {enabled: false, up: 0, down: 0}

# ===== Наборы прокси (подписка) =====
proxy-providers:
  subscription:
    type: http          # http/file/inline
    url: https://example.com/sub # адрес подписки (при http)
    path: ./providers/sub.yaml   # путь кэша
    interval: 3600      # интервал обновления (секунды), 0 — не обновлять
    proxy: DIRECT       # скачивать через этот исходящий
    size-limit: 0       # предел размера загрузки (байты); 0, отрицательное или пусто — 64 MiB
    header: {}          # пользовательские заголовки запроса
    dialer-proxy: ''    # единый цепочный исходящий для узлов набора
    # age-secret-key: '' # закрытый ключ подписки с шифрованием age
    health-check:
      enable: true      # проверка здоровья, по умолчанию false
      url: https://www.gstatic.com/generate_204 # адрес проверки скорости
      interval: 300     # интервал проверки (секунды)
      timeout: 5000     # тайм-аут (миллисекунды)
      lazy: true        # ленивая проверка, по умолчанию true
      expected-status: '*' # ожидаемый код состояния, по умолчанию *
    override:
      additional-prefix: '' # префикс имени узла
      additional-suffix: '' # суффикс имени узла
      # proxy-name: [...]   # правила переименования узлов
      # остальные ключи переопределяют одноимённые поля узла, напр. udp: true
    filter: ''          # оставлять только узлы с совпадением имени (регулярное выражение)
    exclude-filter: ''  # исключать узлы с совпадением имени
    exclude-type: ''    # исключать узлы этих типов
    # payload: []       # при type: inline список узлов пишется прямо здесь

# ===== Группы политик (общие поля, специфичные для типа — на страницах групп) =====
proxy-groups:
  - name: Proxy           # имя, обязательно
    type: select        # select/url-test/fallback/load-balance/smart
    proxies: [Auto, node1, DIRECT] # участники: узлы, группы, встроенные исходящие
    use: [subscription]          # подключить все узлы набора
    # use-position: 0   # позиция вставки участников use
    url: https://www.gstatic.com/generate_204 # адрес проверки здоровья
    interval: 300       # интервал проверки (секунды)
    lazy: true          # ленивая проверка, по умолчанию true
    empty-fallback: COMPATIBLE # резервный исходящий, когда группа пуста
    timeout: 5000       # тайм-аут проверки (миллисекунды), по умолчанию 5000
    max-failed-times: 5 # число подряд неудач для признания отказа, по умолчанию 5
    disable-udp: false  # отключить UDP в группе, по умолчанию false
    include-all: false  # включать все узлы и наборы
    include-all-proxies: false # включать все вручную заданные узлы
    include-all-providers: false # включать все узлы наборов
    filter: ''          # фильтр имён участников (регулярное выражение)
    exclude-filter: ''  # исключение имён участников
    exclude-type: ''    # исключение типов участников
    expected-status: '*' # ожидаемый код состояния проверки здоровья, по умолчанию *
    hidden: false       # скрывать в панели, по умолчанию false
    icon: ''            # URL значка в панели
  - name: Auto
    type: smart         # введено в Concord: автоматический выбор по задержке и поведению подключений
    use: [subscription]
    tolerance: 20       # допуск переключения (миллисекунды)
    # policy-priority: 'HongKong:1.5;Japan:1.2' # шаблон имени:коэффициент предпочтения, разделитель ;

# ===== Наборы правил =====
rule-providers:
  cn:
    type: http          # http/file/inline
    url: https://example.com/cn.mrs # адрес набора (при http)
    path: ./rules/cn.mrs # путь кэша
    interval: 86400     # интервал обновления (секунды)
    proxy: DIRECT       # скачивать через этот исходящий
    behavior: domain    # domain/ipcidr
    format: mrs         # mrs/yaml/text
    size-limit: 0       # предел размера загрузки (байты); 0, отрицательное или пусто — 64 MiB
    header: {}          # пользовательские заголовки запроса
    # payload: []       # при type: inline записи пишутся прямо здесь

# ===== Подправила =====
sub-rules: {}
# sub-rules:
#   sub-rule-name:
#     - DOMAIN-SUFFIX,example.com,DIRECT
#     - MATCH,Proxy

# ===== Правила маршрутизации: сверху вниз, остановка при совпадении =====
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT
  - RULE-SET,cn,DIRECT
  - MATCH,Proxy

# ===== Сниффинг доменов =====
sniffer:
  enable: false         # включить сниффинг, по умолчанию false
  force-dns-mapping: true # трафик redir-host добавляется в кандидаты на сниффинг, по умолчанию true
  parse-pure-ip: true   # цели с чистым IP добавляются в кандидаты на сниффинг, по умолчанию true
  override-destination: true # результат сниффинга как фактическая цель, по умолчанию true
  sniff:                # сниффинг по протоколам, ключи только HTTP/TLS/QUIC
    HTTP: {ports: [80, 8080-8880], override-destination: true}
    TLS: {ports: [443, 8443]}
    QUIC: {ports: [443, 8443]}
  # sniffing: [HTTP, TLS, QUIC]  # альтернативная запись при пустом sniff
  # port-whitelist: [80, 443]    # общие порты протоколов при пустом sniff
  force-domain: []      # известные домены также проходят через принудительный сниффинг
  skip-domain: []       # не применять результат сниффинга при совпадении
  skip-src-address: []  # пропускать эти источники
  skip-dst-address: []  # пропускать эти цели

# ===== Синхронизация времени NTP =====
ntp:
  enable: false         # периодическая синхронизация времени, по умолчанию false
  write-to-system: false # синхронизировать системное время (нужен администратор, на Android игнорируется), по умолчанию false
  server: time.apple.com # сервер NTP, по умолчанию time.apple.com
  port: 123             # порт, по умолчанию 123
  interval: 30          # интервал (минуты), по умолчанию 30
  dialer-proxy: ''      # запрашивать через этот исходящий, по умолчанию пусто (напрямую)

# ===== MITM: перехват HTTPS (новое в Concord, по умолчанию выключено) =====
mitm:
  enable: false         # включить перехват и расшифровку, по умолчанию false
  hostname: ['*.example.com'] # расшифровываемые хосты, поддерживаются подстановочные знаки и исключение через -
  hostname-disabled: [] # записи, убранные из hostname
  skip-server-cert-verify: false # не проверять сертификат вышестоящего сервера, по умолчанию false
  skip-server-cert-verify-hostname: [] # хосты с отдельным освобождением от проверки
  client-source-address: [] # расшифровывать только для этих источников, по умолчанию для всех
  auto-quic-block: true # сбрасывать новые потоки UDP совпавших хостов, вынуждая откат на TCP, по умолчанию true
  url-rewrite: []       # строки перезаписи URL, см. страницу строк перезаписи
  header-rewrite: []    # строки перезаписи заголовков
  body-rewrite: []      # строки перезаписи тела
  map-local: []         # строки локальных ответов
  request-body-mock: [] # строки замены тела запроса
  script: []            # строки скриптов QuickJS, см. страницу скриптов
  h2: false             # предоставлять клиентам HTTP/2, по умолчанию false
  modules: []           # действующие модули, см. страницу модулей
  module-policy: {}     # сопоставление имён политик модулей именам исходящих
  module-language: ''   # язык определения требований модулей, напр. zh-Hans
  decrypt-tls: true     # управление хостом: при false HTTPS не расшифровывается, меняется только открытый HTTP
  ca-fingerprint: ''    # проверенный хостом отпечаток CA; пусто — без ограничения
  limits:               # пределы ресурсов, положительное число перекрывает значение по умолчанию
    script-concurrency: 4
    max-body-size: 10485760
    body-buffer: 83886080    # предел буфера тела, по умолчанию 80 MiB
    script-memory: 503316480 # предел памяти скриптов, по умолчанию 480 MiB
    capture-entries: 2000
    capture-bytes: 67108864  # предел захваченного тела, по умолчанию 64 MiB
    certificate-cache: 1024
    max-sessions: 0     # 0 — без предела

# ===== Mesh: объединение в сеть (архитектура Concord, по умолчанию выключено) =====
mesh:
  tailscale:
    enable: false       # присоединиться к tailnet, по умолчанию false
    hostname: ''        # имя хоста узла, по умолчанию системное имя хоста
    auth-key: ''        # auth key для входа
    control-url: ''     # адрес собственного управляющего сервиса, по умолчанию управляющий сервис Tailscale
    state-dir: ''       # каталог состояния, по умолчанию tailscale в домашнем каталоге
    ephemeral: false    # временный узел, по умолчанию false
    accept-routes: false # принимать маршруты подсетей, по умолчанию false
    inbound:             # порты loopback устройства, доступные пирам tailnet
      tcp: [8080]
      udp: [41641]
    exit-node: ''       # IP/имя выходного узла или auto:any, по умолчанию не используется
    exit-node-allow-lan-access: false # при использовании выходного узла сохранять доступ к локальной сети, по умолчанию false
    dialer-proxy: ''    # потоковые соединения самого узла набирать через этот исходящий; UDP-сокет WireGuard остаётся на устройстве
    interface-name: ''  # исходящий интерфейс узла, по умолчанию как верхний уровень
    routing-mark: 0     # метка маршрутизации узла, по умолчанию как верхний уровень
```

## Примечания

- Заполнители включают `example.com`, адрес подписки, имя пользователя и пароль, ключ.
- Рецепт конфигурации (`compose`) — отдельный формат файла, его нельзя записывать рядом с другими ключами верхнего уровня профиля; см. [Рецепты конфигурации](../config/compose.md).
