# <span class="concord-new-title">rules</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rules}

Каждая запись `rules` — одна строка правила, синтаксис как в
`[Rule]` Surge. Набор правил, объявленный в `rule-providers`,
упоминается как `RULE-SET,<имя>,<политика>`:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

`rule-providers` объявляет наборы правил по именам, чтобы на них
ссылались [`rules`](#rules). Содержимое набора правил
записывается inline или даётся по URL:

```yaml
rule-providers:
  extra:
    behavior: domain
    type: inline
    payload:
      - ads.example.com
      - tracker.example.net
  remote:
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
    interval: 86400
```

| Имя | Значения | По умолчанию | Примечания |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | Обязательно | Форма содержимого |
| `format` | `yaml` / `text` / `mrs` | `yaml` | Формат содержимого |
| `type` | `inline` / `http` | `http` | Источник |
| `payload` | Список | — | Содержимое при `type: inline`; см. ниже |
| `url` | Строка | — | Обязателен при `type: http` или опущенном `type` |
| `interval` | Целое число (секунды) | — | Интервал обновления |

При `type: inline` каждая запись `payload` по `behavior` —:

| `behavior` | Каждая запись |
|---|---|
| `domain` | Один домен |
| `ipcidr` | Один CIDR |
| `classical` | Одно правило без политики |
