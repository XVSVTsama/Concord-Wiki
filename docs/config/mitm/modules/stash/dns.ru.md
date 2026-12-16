# <span class="concord-new-title">Служба DNS и Hosts</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#dns}

`dns` содержит серверы DNS, фильтр fake-ip и сервер для
отдельных доменов; `hosts` — ключ верхнего уровня рядом с
`dns`, см. [`hosts`](#hosts):

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `nameserver` | Список серверов или одно значение | Пусто | Серверы DNS |
| `default-nameserver` | Список серверов или одно значение | Пусто | Серверы DNS по умолчанию |
| `fake-ip-filter` | Список или одно значение | Пусто | Список фильтра fake-ip |
| `nameserver-policy` | Сопоставление | Пусто | Домены к серверу или списку серверов |

Формы серверов — как в `[General]` Surge: IP (с необязательным
портом, IPv6 в скобках), `system` / `syslib` или URL со схемой
`udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`, `dhcp`
или `rcode`. Адрес, начинающийся с `h3://`, считается адресом
`https` с `#h3=true`, а `system` / `syslib` — как `system://`.

Итоговый порядок трёх ключей-списков (`nameserver`,
`default-nameserver` и `fake-ip-filter`): по умолчанию этот
список первым, соответствующий список профиля после него; при
метке `#!append` в комментарии в строке ключа список профиля
первым, этот список после него; при `#!replace` остаётся
только этот список. Метка находится в комментарии в строке
самого ключа, как в `nameserver: #!append` выше, из-за чего
этот список идёт после `nameserver` профиля. У
`nameserver-policy` такой семантики меток нет; его записи
присоединяются к `nameserver-policy` профиля.

## <span class="concord-new-field">DNS-серверы (nameserver)</span> {#nameserver}

Тип: список серверов или одно значение. Опущен: `dns.nameserver` профиля не меняется.

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

`nameserver` попадает в `dns.nameserver` профиля; его
порядок относительно собственного списка профиля задаёт метка
в строке ключа, как выше. Порядок внутри списка — как записан.

## <span class="concord-new-field">DNS-серверы по умолчанию (default-nameserver)</span> {#default-nameserver}

Тип: список серверов или одно значение. Опущен: `dns.default-nameserver` профиля не меняется.

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

`default-nameserver` попадает в `dns.default-nameserver`
профиля — серверы по умолчанию, используемые для разрешения
доменных имён других серверов DNS. Семантика меток и порядка
— как у `nameserver`.

## <span class="concord-new-field">Домены без fake-ip (fake-ip-filter)</span> {#fake-ip-filter}

Тип: список или одно значение, каждая запись — шаблон домена. Опущен: `dns.fake-ip-filter` профиля не меняется.

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

`fake-ip-filter` попадает в `dns.fake-ip-filter` профиля:
совпадающие домены не идут через fake-ip. Семантика меток и
порядка — как у `nameserver`; каждая запись присоединяется к
списку как записана, в форме записей `fake-ip-filter`
профиля.

## <span class="concord-new-field">DNS-серверы по доменам (nameserver-policy)</span> {#nameserver-policy}

Тип: сопоставление, домены к серверу или списку серверов. Опущен: записи серверов по доменам не присоединяются.

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

Каждая запись `nameserver-policy` называет серверы разрешения
для этого домена и попадает в `dns.nameserver-policy`
профиля; одно значение и список из одной записи — одно и то
же. Форма `server:` под [`hosts`](#hosts) попадает туда же.

## <span class="concord-new-field">Сопоставление разрешения доменов (hosts)</span> {#hosts}

`hosts` — сопоставление доменов с целями разрешения, значение —
одна цель или список целей:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

Тип: сопоставление, домены (допустимы подстановочные знаки, такие как `*`) к цели или списку целей. Опущен: `hosts` профиля не меняется.

IP или домен-псевдоним, или их список: Домен разрешается в эти цели, в `hosts` профиля.

`server:<сервер DNS>`: `nameserver-policy` этого домена; формы серверов как в `dns`.

`script:<имя скрипта>`: Разрешается этим скриптом `dns`.

При значении-списке порядок списка — порядок целей. `server:`
и `script:` — префиксы одного значения, не смешиваются со
списком целей.
