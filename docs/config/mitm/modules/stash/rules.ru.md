# <span class="concord-new-title">Правила</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#rules}

Каждый элемент `rules` — одна строка правила с синтаксисом `[Rule]` Surge; без него правила не добавляются:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Правила стоят перед собственными правилами профиля и сопоставляются по порядку списка; среди политик `DIRECT` — напрямую, `REJECT` и подобные — отказ, остальные — имена исходящих из профиля.

## <span class="concord-new-title">`RULE-SET,<имя>,<политика>`</span> {#rule-set}

Нагрузка — имя набора правил из [`rule-providers`](rule-providers.md#rule-providers); политика задаёт исходящий для соединений, совпавших с этим набором.
