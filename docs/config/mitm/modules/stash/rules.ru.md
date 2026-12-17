# <span class="concord-new-title">Правила</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#rules}

Каждый элемент `rules` — одна строка правила с типами правил и синтаксисом политик Stash; без него правила не добавляются:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Правила стоят перед собственными правилами профиля и сопоставляются по порядку списка; поле политики обязательно. Часто используются типы `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `IP-CIDR`, `GEOIP`, `RULE-SET`, `NETWORK`, `PROTOCOL` и `DST-PORT`; политики — `DIRECT`, `REJECT` или имена исходящих из конфигурации.

## <span class="concord-new-title">`RULE-SET,extra,DIRECT`</span> {#rule-set}

Полезная нагрузка может быть именем набора правил из [`rule-providers`](rule-providers.md#rule-providers), URL, `LAN`, `SYSTEM` или файлом вложения; политика задаёт исходящий для соединений, совпавших с этим набором.
