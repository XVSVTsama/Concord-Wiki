# Процесс разрешения

## Пример конфигурации

```{.yaml linenums="1"}
dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  nameserver:
    - https://doh.pub/dns-query
  fallback:
    - https://8.8.8.8/dns-query
  direct-nameserver:
    - system
  proxy-server-nameserver:
    - https://doh.pub/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
  fallback-filter:
    geoip: true
    geoip-code: CN
    geosite:
      - gfw
    ipcidr:
      - 240.0.0.0/4
    domain:
      - '+.google.com'
      - '+.facebook.com'
      - '+.youtube.com'

rules:
- DOMAIN-SUFFIX,google.com,PROXY
- GEOIP,CN,DIRECT
- MATCH,PROXY
```

## Процесс

```mermaid
%%{init: {"flowchart": {"curve": "linear"}}}%%
flowchart TD
  subgraph IN["Вход"]
  Listen["dns.listen<br/>UDP/TCP"]
  Admit["Входная проверка<br/>QR=1 игнорируется; NOTIMP / FORMERR"]
  Hijack["TUN dns-hijack<br/>UDP/TCP"]
  DnsOut["Исходящий dns<br/>TCP/UDP"]
  end
  subgraph SRV["Запросы серверам"]
  Hosts["hosts<br/>use-hosts + IN A/AAAA/CNAME<br/>скрипт / значение / псевдоним"]
  Mesh["Захват mesh"]
  Mode["enhanced-mode"]
  FakeFilter["fake-ip-filter-mode<br/>blacklist: совпадение → реальный IP<br/>whitelist: совпадение → fake-ip<br/>rule: первое совпадение<br/>задаёт real-ip/fake-ip<br/>нет — fake-ip"]
  FakeReply["fake-ip ответ<br/>A/AAAA: из пула; TTL fake-ip-ttl<br/>нет пула / ошибка → пусто<br/>SVCB/HTTPS: пусто"]
  Real["Реальное разрешение<br/>IPv6 выкл.: AAAA пусто, удалить IPv6 hint из SVCB/HTTPS<br/>redir-host / fake-ip: сопоставление глобальных одноадресных IP (normal: без сопоставления)"]
  Resp["Ответ<br/>UDP: обрезка по лимиту EDNS (≤2048) + TC / TCP: полный кадр<br/>ошибка: SERVFAIL + EDNS"]
  Reverse["TUN-соединение TCP/UDP с сопоставленным IP<br/>обратный поиск при подключении; для fake-ip без записи — ошибка<br/>восстановленный домен попадает в правила"]
  end
  subgraph INT["Внутреннее разрешение и соединения"]
  Rule["Сопоставление правил"]
  IPOut["Назначение IP"]
  RuleNeed["Правилу нужен IP"]
  DirectTarget["Домен прямой цели (TCP/UDP)"]
  ProxyTarget["Цель через прокси"]
  Local["Внутренние hosts / mesh<br/>без выделения fake-ip и без сопоставления"]
  PickGroup["Выбор группы по типу запроса"]
  DirectG["группа direct-nameserver<br/>домены прямых целей TCP и UDP разрешаются здесь<br/>кэш → (policy основной группы только при direct-nameserver-follow-policy) → параллельно<br/>без fallback"]
  ProxyG["группа proxy-server-nameserver<br/>кэш → proxy-server-nameserver-policy → параллельно<br/>без fallback"]
  ProxyServer["Домен прокси-сервера"]
  Direct["Прямое подключение"]
  ProxyConn["Подключение через прокси"]
  end
  subgraph MAIN["Основная группа разрешения"]
  Cache["Кэш основной группы<br/>попадание / истёк: TTL 1 + обновление в фоне<br/>промах — далее"]
  Policy["nameserver-policy<br/>блоки в порядке конфигурации<br/>первое совпадение<br/>последовательный доменный блок (trie)<br/>точное → * → +<br/>geosite / rule-set: отдельные блоки"]
  Fallback["fallback<br/>IN A/AAAA/CNAME и задан"]
  FBDomain["Домен совпал с fallback-filter<br/>geosite / domain"]
  NSBatch["Выбранный список серверов<br/>все параллельно; первый пригодный<br/>непригодны: ошибка транспорта<br/>SERVFAIL / REFUSED<br/>пригодны: NXDOMAIN / пустой ответ<br/>rcode:// сразу"]
  FBBatch["Список fallback<br/>все параллельно; первый пригодный<br/>те же правила, что у nameserver"]
  FBConcurrent["fallback-lazy-query<br/>false: nameserver и fallback параллельно<br/>true: сначала nameserver, fallback при необходимости<br/>основной пригоден: есть IP и ни один не попадает в geoip/ipcidr"]
  IPs["IP получен"]
  end
  Listen --> Admit
  Admit -->|проверка пройдена| Hosts
  Admit -->|NOTIMP / FORMERR| Resp
  Hijack -->|без проверки| Hosts
  DnsOut -->|без проверки| Hosts
  Hosts -->|ответ| Resp
  Hosts -->|промах / псевдоним| Mesh
  Mesh -->|имя занято| Resp
  Mesh -->|не занято| Mode
  Mode -->|fake-ip| FakeFilter
  Mode -->|redir-host / normal| Real
  FakeFilter -->|пропуск; удалить все SVCB/HTTPS hints| Real
  FakeFilter -->|fake-ip| FakeReply
  FakeReply -->|A/AAAA / SVCB / HTTPS| Resp
  FakeReply -->|другие типы| Real
  FakeReply -->|TUN-соединение| Reverse
  Real -->|в основную группу| Cache
  Cache -->|попадание / истёк| IPs
  Cache -->|промах| Policy
  Policy -->|совпало, только этот список| NSBatch
  Policy -->|нет| Fallback
  Fallback -->|не применим| NSBatch
  Fallback -->|применим| FBDomain
  FBDomain -->|да| FBBatch
  FBDomain -->|нет| FBConcurrent
  NSBatch -->|первый пригодный| IPs
  FBBatch -->|первый пригодный| IPs
  FBConcurrent -->|основной пригоден → он| IPs
  IPs -->|вернуть ответ| Resp
  Rule -->|нужен IP| RuleNeed
  Rule -->|прямой / нет совпадения| DirectTarget
  Rule -->|прокси| ProxyTarget
  RuleNeed --> Local
  DirectTarget --> Local
  ProxyTarget -->|разрешение сервера| ProxyServer
  ProxyTarget -->|TCP: домен прокси, удалённое разрешение<br/>UDP: обычный прокси, локальное разрешение<br/>известный IP переиспользуется, иначе основная группа| ProxyConn
  ProxyServer --> Local
  Local -->|попадание| IPOut
  Local -->|промах| PickGroup
  PickGroup -->|правило / нет отдельной группы| Cache
  PickGroup -->|прямой выход TCP/UDP и задан direct-nameserver| DirectG
  PickGroup -->|задан proxy-server-nameserver| ProxyG
  DirectG -->|IP| Direct
  ProxyG -->|IP| ProxyConn
  IPs -->|IP| IPOut
  IPOut -->|правило продолжает| Rule
  IPOut -->|прямой| Direct
  IPOut -->|сервер прокси| ProxyConn
  Reverse ~~~ Rule
```

### Различия разрешения для TCP и UDP

- **Цель прокси — домен**: пока цель остаётся доменом, TCP сохраняет её и передаёт прокси для удалённого разрешения; локальный запрос для IP-правил её не заменяет. Для обычного прокси UDP-цель сначала разрешается локально (только один адрес; IP с этапа правил переиспользуется, иначе используется основная группа). Узлы со своим разрешением имён (например, WireGuard, OpenVPN, EasyTier, mesh) — исключения.
- **Прямая цель — домен**: TCP и UDP разрешают имя локально; `direct-nameserver` действует для обоих. UDP берёт один адрес, TCP может пробовать несколько.
- **Правилу нужен IP**: при этом оба протокола разрешают имя локально на этапе правил; полученный IP может также переиспользоваться для последующего локального разрешения UDP-цели.
- **Остальные этапы**: `nameserver-policy`, fallback, кэш, параллельные запросы, обратный поиск по fake-ip / redir-host в TUN и `proxy-server-nameserver` не различаются для TCP и UDP клиента.
