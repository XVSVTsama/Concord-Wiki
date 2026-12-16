# <span class="concord-new-title">Правила и наборы правил</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rules}

## <span class="concord-new-title">Форма строки правила</span> {#rule-line-form}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

Каждая запись `rules` — одна строка правила, синтаксис как в `[Rule]` Surge. Форма — `тип,нагрузка,политика[,опции…]`.

## <span class="concord-new-title">Позиция и порядок</span> {#rules-position-order}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Правила ставятся перед собственными правилами профиля и сопоставляются по порядку списка.

## <span class="concord-new-title">`RULE-SET,<имя>,<политика>`</span> {#rule-set-reference}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Набор правил, объявленный в `rule-providers`, упоминается в этой форме:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Тип: список, каждая запись — одна строка правила. Опущен: правила не присоединяются.

Любое другое имя политики — исходящее направление в профиле.

## <span class="concord-new-title">DIRECT</span> {#direct}

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
```

`DIRECT` — прямое соединение.

## <span class="concord-new-title">REJECT</span> {#reject}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`REJECT` и родственные имена — отказы.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Нагрузка `RULE-SET` — имя набора правил, объявленного в [`rule-providers`](#rule-providers).

### <span class="concord-new-title">Политика</span> {#rule-set-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Его политика определяет исходящее направление для соединений, совпадающих с этим набором.

## <span class="concord-new-field">rule-providers</span> {#rule-providers}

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

### <span class="concord-new-field">behavior</span> {#behavior}

Значения: `domain`, `ipcidr`, `classical`; обязательно.

```yaml
    behavior: domain
```

`behavior` объявляет форму содержимого набора правил, внутри каждого объявления набора, и определяет, как читается каждая запись [`payload`](#payload) и удалённого содержимого.

#### <span class="concord-new-title">Разделение с `format`</span> {#behavior-vs-format}

```yaml
    behavior: domain
    format: mrs
```

Он находится рядом с [`format`](#format): `behavior` — форма содержимого, `format` — формат файла.

#### <span class="concord-new-title">domain</span> {#behavior-domain}

```yaml
    behavior: domain
    type: inline
    payload:
      - ads.example.com
```

Каждая запись — один домен.

#### <span class="concord-new-title">ipcidr</span> {#behavior-ipcidr}

```yaml
    behavior: ipcidr
    type: inline
    payload:
      - 203.0.113.0/24
```

Каждая запись — один CIDR.

#### <span class="concord-new-title">classical</span> {#behavior-classical}

```yaml
    behavior: classical
    type: inline
    payload:
      - DOMAIN,x.test
```

Каждая запись — одно правило без политики, записывается как строка `rules` без политики.

##### <span class="concord-new-title">Политика ссылающейся строки</span> {#behavior-classical-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Исходящее направление для совпадения определяет политика ссылающейся строки `RULE-SET`.

### <span class="concord-new-field">format</span> {#format}

Значения: `yaml`, `text`, `mrs`. Опущен: `yaml`.

```yaml
    format: mrs
```

`format` — формат содержимого набора правил.

#### <span class="concord-new-title">Удалённое и inline</span> {#format-remote-inline}

```yaml
    format: mrs
    url: https://cdn.test/remote.mrs
```

Он одинаково применим к удалённому содержимому из `url` и inline-содержимому.

#### <span class="concord-new-title">yaml</span> {#format-yaml}

```yaml
    format: yaml
```

Формат содержимого — `yaml`. При `behavior: classical` формат — `yaml` или `text`.

#### <span class="concord-new-title">text</span> {#format-text}

```yaml
    format: text
```

Формат содержимого — `text`. При `behavior: classical` формат — `yaml` или `text`.

#### <span class="concord-new-title">mrs</span> {#format-mrs}

```yaml
    format: mrs
```

Формат содержимого — `mrs`.

### <span class="concord-new-field">type</span> {#type}

Значения: `inline`, `http`. Опущен: `http`.

```yaml
    type: inline
```

`type` определяет, откуда берётся содержимое.

#### <span class="concord-new-title">inline</span> {#type-inline}

```yaml
    type: inline
    payload:
      - ads.example.com
```

Содержимое записывается в `payload` той же записи.

#### <span class="concord-new-title">http</span> {#type-http}

```yaml
    type: http
    url: https://cdn.test/remote.mrs
```

Содержимое даётся через `url` той же записи; опущенный `type` — то же, что `http`.

### <span class="concord-new-field">payload</span> {#payload}

Тип: список. Опущен: у набора правил с `type: inline` нет inline-содержимого.

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

`payload` — содержимое набора правил при `type: inline`; форма каждой записи по `behavior` — в разделах под [`behavior`](#behavior).

### <span class="concord-new-field">url</span> {#url}

Тип: строка. Опущен: у набора правил с `type: http` или опущенным `type` нет удалённого содержимого.

```yaml
    url: https://cdn.test/remote.mrs
```

`url` — адрес удалённого набора правил, рядом с `behavior` и `format`.

#### <span class="concord-new-title">Как читается содержимое</span> {#rule-provider-url-reading}

```yaml
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
```

Содержимое читается по `format` и толкуется по `behavior`.

#### <span class="concord-new-title">`interval`</span> {#rule-provider-url-interval}

```yaml
    url: https://cdn.test/remote.mrs
    interval: 86400
```

Интервал обновления — [`interval`](#interval) той же записи. Обязателен при `type: http` или опущенном `type`.

### <span class="concord-new-field">interval</span> {#interval}

Тип: целое число (секунды). Опущен: интервал обновления по умолчанию у хоста; `0` означает отсутствие обновлений.

```yaml
    interval: 86400
```

`interval` — интервал обновления набора правил из `url`, в том же объявлении.

#### <span class="concord-new-title">На что он действует</span> {#interval-target}

```yaml
    url: https://cdn.test/remote.mrs
    interval: 86400
```

Он действует только на удалённое содержимое.