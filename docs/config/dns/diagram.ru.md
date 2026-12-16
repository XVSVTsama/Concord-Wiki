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

## Процесс

DNS-запросы поступают от слушателя `dns.listen` или из перехвата DNS в TUN и обрабатываются согласно `enhanced-mode`.

Внутреннее разрешение доменов происходит, когда подключению нужно разрешить домен. Прямые выходы используют `direct-nameserver`, домены прокси-узлов — `proxy-server-nameserver`, а если они не настроены, используется основная группа разрешения (`nameserver-policy`, `nameserver`, `fallback`), как и для остальных доменов.

```mermaid
flowchart TD
  Query[DNS-запрос]
  Hosts{use-hosts и запрос A/AAAA/CNAME совпадает с hosts}
  HostAnswer[Ответ результатом hosts]
  Fake{режим fake-ip и не отфильтровано fake-ip-filter}
  FakeAnswer[Выделить ответ fake-ip]
  Group[Выбор группы разрешения]
  Policy{Совпадение с nameserver-policy}
  PolicyNS[Запрос к серверам политики]
  FallbackDomain{fallback настроен и домен совпадает с<br/>geosite/domain в fallback-filter}
  FallbackOnly[Запрос только к fallback]
  Main[Запрос к nameserver]
  Check{IP результата совпадает с geoip/ipcidr<br/>в fallback-filter, или запрос не удался/результат пуст}
  Fallback[Использовать результат fallback]
  Answer[Вернуть результат разрешения]

  Query --> Hosts
  Hosts -- да --> HostAnswer
  Hosts -- нет --> Fake
  Fake -- да --> FakeAnswer
  Fake -- нет --> Group
  Group --> Policy
  Policy -- да --> PolicyNS --> Answer
  Policy -- нет --> FallbackDomain
  FallbackDomain -- да --> FallbackOnly --> Answer
  FallbackDomain -- нет --> Main
  Main --> Check
  Check -- да --> Fallback --> Answer
  Check -- нет --> Answer
```

### hosts

Когда значение `hosts` — домен-псевдоним, вместо него запрашивается цель псевдонима, а в ответ включается запись CNAME; внутреннее разрешение доменов также сначала проверяет `hosts`

### fake-ip

В режиме fake-ip на запросы A/AAAA отвечают выделенным fake-ip; без соответствующего пула адресов (например, запрос A, когда настроен только `fake-ip-range6`) возвращается пустое разрешение. Запросы SVCB/HTTPS возвращают пустое разрешение; остальные типы продолжают запрос к вышестоящему (upstream) серверу. Домены, отфильтрованные `fake-ip-filter`, запрашиваются по реальным IP

### redir-host / normal

Режим `redir-host` возвращает реальные IP и записывает соответствие IP и домена; режим `normal` его не записывает

### ipv6

Когда `ipv6` верхнего уровня или `dns.ipv6` равен `false`, вышестоящие запросы AAAA возвращают пустое разрешение; совпадение с hosts по-прежнему обслуживается из hosts

### nameserver

Серверы одной группы разрешения запрашиваются параллельно, берётся первый пригодный результат. Результаты A/AAAA/CNAME кэшируются по TTL

### fallback

Когда настроен `fallback`, запросы A/AAAA/CNAME выбирают между результатами `nameserver` и `fallback` согласно `fallback-filter`; `fallback-lazy-query` определяет, запрашиваются ли оба параллельно или `fallback` запрашивается только при необходимости. Остальные типы используют только `nameserver` (или серверы совпавшей политики)

### default-nameserver

Собственные домены DNS-серверов разрешаются через `default-nameserver`
