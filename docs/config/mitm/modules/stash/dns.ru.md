# <span class="concord-new-title">dns</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#dns}

`dns` содержит серверы DNS, фильтр fake-ip и сервер для
отдельных доменов:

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
или `rcode`.

Итоговый порядок трёх ключей-списков (`nameserver`,
`default-nameserver` и `fake-ip-filter`): по умолчанию этот
список первым, соответствующий список профиля после него; при
метке `#!append` в комментарии в строке ключа список профиля
первым, этот список после него; при `#!replace` остаётся
только этот список. В примере выше `nameserver` идёт после
`nameserver` профиля.

## hosts {#hosts}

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

| Значение | Примечания |
|---|---|
| IP или домен-псевдоним, или их список | Домен разрешается в эти цели |
| `server:<сервер DNS>` | `nameserver-policy` этого домена; формы серверов как в `dns` |
| `script:<имя скрипта>` | Разрешается этим скриптом `dns` |
