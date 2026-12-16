# <span class="concord-new-title">Правила и наборы правил</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rules}

Каждая запись `rules` — одна строка правила, синтаксис как в
`[Rule]` Surge: форма — `тип,нагрузка,политика[,опции…]`,
ставится перед собственными правилами профиля и сопоставляется
по порядку списка. Набор правил, объявленный в
`rule-providers`, упоминается как `RULE-SET,<имя>,<политика>`:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Тип: список, каждая запись — одна строка правила. Опущен: правила не присоединяются.

Политика `DIRECT` — прямое соединение, `REJECT` и родственные
— отказы, а любое другое имя — исходящее направление в
профиле. Нагрузка `RULE-SET` — имя набора правил,
объявленного в [`rule-providers`](#rule-providers), а его
политика определяет исходящее направление для соединений,
совпадающих с этим набором.

## <span class="concord-new-field">Поставщики наборов правил (rule-providers)</span> {#rule-providers}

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

### <span class="concord-new-field">Форма содержимого (behavior)</span> {#behavior}

Значения: `domain`, `ipcidr`, `classical`; обязательно.

```yaml
    behavior: domain
```

`behavior` объявляет форму содержимого набора правил, внутри
каждого объявления набора, и определяет, как читается каждая
запись [`payload`](#payload) и удалённого содержимого: записи
`domain` — домены, `ipcidr` — CIDR, а `classical` — строки
правил без политики. Он находится рядом с [`format`](#format):
`behavior` — форма содержимого, `format` — формат файла.

### <span class="concord-new-field">Формат содержимого (format)</span> {#format}

Значения: `yaml`, `text`, `mrs`. Опущен: `yaml`.

```yaml
    format: mrs
```

`format` — формат содержимого набора правил, как удалённого
содержимого из `url`, так и inline-содержимого. При
`behavior: classical` формат — `yaml` или `text`.

### <span class="concord-new-field">Тип источника (type)</span> {#type}

Значения: `inline`, `http`. Опущен: `http`.

```yaml
    type: inline
```

`type` определяет, откуда берётся содержимое: при `inline`
оно записано в `payload` той же записи; при `http` (включая
опущенный) оно даётся `url` той же записи.

### <span class="concord-new-field">Встроенное содержимое (payload)</span> {#payload}

Тип: список. Опущен: у набора правил с `type: inline` нет inline-содержимого.

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

`payload` — содержимое набора правил при `type: inline`;
каждая запись по `behavior` —:

| `behavior` | Каждая запись |
|---|---|
| `domain` | Один домен |
| `ipcidr` | Один CIDR |
| `classical` | Одно правило без политики |

Запись `classical` пишется как строка `rules` без политики,
как в `DOMAIN,x.test`; исходящее направление при совпадении
определяет политика ссылающейся строки `RULE-SET`.

### <span class="concord-new-field">URL удалённого набора правил (url)</span> {#url}

Тип: строка. Опущен: у набора правил с `type: http` или опущенным `type` нет удалённого содержимого.

```yaml
    url: https://cdn.test/remote.mrs
```

`url` — адрес удалённого набора правил, рядом с `behavior` и
`format`: содержимое читается по `format` и толкуется по
`behavior`. Интервал обновления — [`interval`](#interval) той
же записи.

### <span class="concord-new-field">Интервал обновления (interval)</span> {#interval}

Тип: целое число (секунды). Опущен: интервал обновления по умолчанию у хоста; `0` означает отсутствие обновлений.

```yaml
    interval: 86400
```

`interval` — интервал обновления набора правил из `url`, в том
же объявлении; он действует только на удалённое содержимое.
