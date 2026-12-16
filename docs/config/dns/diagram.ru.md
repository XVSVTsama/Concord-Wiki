# Процесс разрешения

## Пример конфигурации

```{.yaml linenums="1"}
dns:
  enable: true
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
```

## Источники запросов

При `dns.enable: true` и непустом `dns.listen` ведётся прослушивание DNS-запросов.

Когда TUN работает, запросы, адрес назначения которых совпадает с `tun.dns-hijack`, попадают в ту же цепочку обработки.

Запросы от исходящих подключений типа `dns` попадают в ту же цепочку обработки.

При `dns.enable: false` прослушивания нет; перехват TUN и исходящие `dns` по-прежнему отвечают, используя только системный DNS и `hosts`, без fake-ip, redir-host, `nameserver-policy` и `fallback`.

`enhanced-mode` по умолчанию равен `redir-host` и действует только при `dns.enable: true`.

## Внутреннее разрешение доменов

Прямые выходы используют `direct-nameserver`; домены прокси-узлов используют `proxy-server-nameserver`.

Если соответствующий элемент не настроен, используется основная группа разрешения: `nameserver-policy`, `nameserver`, `fallback`.

Группа `proxy-server-nameserver` использует `proxy-server-nameserver-policy`, без `fallback`.

У группы `direct-nameserver` нет `fallback`; при `direct-nameserver-follow-policy: true` она разделяет `nameserver-policy`.

Внутреннее разрешение сначала проверяет `hosts`, не выделяет fake-ip и не записывает соответствие IP и домена. `use-hosts` не влияет на проверку `hosts` при внутреннем разрешении.

## Процесс

```mermaid
flowchart TD
  Query[DNS-запрос]
  Hosts{use-hosts и запрос A/AAAA/CNAME класса IN совпадает с hosts}
  HostAnswer[Ответ результатом hosts]
  Fake{режим fake-ip и не отфильтровано fake-ip-filter}
  FakeAnswer[Выделить ответ fake-ip]
  Cache{Попадание в кэш}
  Policy{Совпадение с nameserver-policy}
  PolicyNS[Запрос к серверам политики]
  FallbackDomain{fallback настроен и домен запроса A/AAAA/CNAME класса IN совпадает с<br/>geosite/domain в fallback-filter}
  FallbackOnly[Запрос только к fallback]
  Main[Запрос к nameserver]
  Check{nameserver завершается ошибкой, не возвращает IP или любой IP вызывает<br/>geoip/ipcidr в fallback-filter}
  Fallback[Использовать результат fallback]
  Answer[Вернуть результат разрешения]

  Query --> Hosts
  Hosts -- да --> HostAnswer
  Hosts -- нет --> Fake
  Fake -- да --> FakeAnswer
  Fake -- нет --> Cache
  Cache -- да --> Answer
  Cache -- нет --> Policy
  Policy -- да --> PolicyNS --> Answer
  Policy -- нет --> FallbackDomain
  FallbackDomain -- да --> FallbackOnly --> Answer
  FallbackDomain -- нет --> Main
  Main --> Check
  Check -- да --> Fallback --> Answer
  Check -- нет --> Answer
```

### hosts

`use-hosts` по умолчанию равен `true`. Он управляет только этапом `hosts` в цепочке DNS-запросов.

Для запросов A/AAAA цепочка псевдонимов прослеживается внутри таблицы `hosts`; если цепочка заканчивается IP, в ответе напрямую возвращается IP, без CNAME.

Если псевдонима в конце цепочки нет в таблице, вместо него запрашивается конечная цель. Ответ включает CNAME от исходного имени к конечной цели. `hosts` повторно не проверяется.

Запросы CNAME совпадают только с записями-псевдонимами. Возвращается только CNAME; цель не запрашивается.

При несовпадении семейства адресов возвращается пустой ответ. Запрос к вышестоящему серверу не продолжается.

При внутреннем разрешении, если псевдоним указывает за пределы таблицы, запрашивается исходное имя. Цель псевдонима вместо него не запрашивается.

### fake-ip

На запросы A/AAAA отвечают выделенным fake-ip; без соответствующего пула адресов или при ошибке выделения возвращается пустой ответ.

Запросы SVCB/HTTPS возвращают пустой ответ и не пересылаются вышестоящему серверу.

Остальные типы запрашиваются по-настоящему у вышестоящего сервера.

Домены, отфильтрованные `fake-ip-filter`, запрашиваются по-настоящему; из ответов SVCB/HTTPS удаляются все IP-подсказки (hints).

### redir-host / normal

`redir-host` и настоящие запросы в режиме fake-ip записывают соответствие IP и домена; `normal` его не записывает.

Соответствие записывает только глобальные одноадресные (unicast) IP; IP в ответах `hosts` не ограничены глобальными одноадресными.

### ipv6

`ipv6` верхнего уровня по умолчанию равен `true`; `dns.ipv6` по умолчанию равен `false`.

В цепочке DNS-запросов, если любой из них равен `false`, вышестоящие запросы AAAA возвращают пустой ответ, совпадения с `hosts` по-прежнему обслуживаются из `hosts`, а из ответов SVCB/HTTPS удаляются подсказки IPv6.

Внутреннее разрешение учитывает только `ipv6` верхнего уровня.

### nameserver

Серверы одной группы разрешения запрашиваются параллельно, и берётся первый пригодный результат; ошибки, SERVFAIL и REFUSED не пригодны, а NXDOMAIN и пустые ответы пригодны.

Результаты всех типов кэшируются по TTL, кроме TXT для `_acme-challenge`; TTL берётся минимальным по секциям ответа, а TTL, равный 0, не кэшируется.

Кэш изолирован по группам разрешения; на истёкшие записи отвечают с TTL 1 и обновляют их в фоне.

### fallback

`fallback` участвует только в запросах A/AAAA/CNAME класса IN; при совпадении с `nameserver-policy` запрашиваются только серверы политики.

Когда домен совпадает с `geosite`/`domain` в `fallback-filter`, запрашивается только `fallback`.

В остальных случаях запрашивается `nameserver`: результат сохраняется, если он непуст и ни один IP не вызывает фильтр; при ошибке, отсутствии IP или вызове фильтра любым IP используется результат `fallback`, а если `fallback` завершается ошибкой, весь запрос завершается ошибкой.

При `geoip-code: CN` IP вне CN вызывает фильтр, IP без записи о стране также вызывает его, а адреса локальной сети — нет; совпадение с `ipcidr` вызывает фильтр.

`fallback-lazy-query` по умолчанию равен `false`: `nameserver` и `fallback` запрашиваются параллельно, а выбор делается после оценки; при `true` `fallback` запрашивается только при необходимости.

### default-nameserver

Домены вышестоящих серверов каждой группы разрешения разрешаются через `default-nameserver`; его записи — обычные IP или `system`.
