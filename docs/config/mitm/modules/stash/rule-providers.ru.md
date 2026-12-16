# <span class="concord-new-title">Наборы правил</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#rule-providers}

`rule-providers` объявляет наборы правил по именам для ссылок из [`rules`](rules.md#rules), содержимое пишется встроенно или задаётся по URL:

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

## <span class="concord-new-field">behavior</span> {#behavior}

```yaml
    behavior: domain
```

Значения: `domain`, `ipcidr`, `classical`, обязательно; объявляет форму содержимого, определяя чтение каждого элемента [`payload`](#payload) и удалённого содержимого, рядом с [`format`](#format), отвечающим за формат файла.

Каждый элемент `classical` — правило без политики, записанное как строка `rules` без политики, исходящий при совпадении задаёт политика ссылающейся строки `RULE-SET`.

## <span class="concord-new-field">format</span> {#format}

```yaml
    format: mrs
```

Значения: `yaml`, `text`, `mrs`, без него — `yaml`; применяется одинаково к удалённому содержимому по `url` и встроенному, при `behavior: classical` формат — `yaml` или `text`.

## <span class="concord-new-field">type</span> {#type}

```yaml
    type: inline
```

Значения: `inline`, `http`, без него — `http`; содержимое `inline` пишется в `payload` элемента, содержимое `http` задаётся его `url`.

## <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

Тип: список; содержимое набора правил при `type: inline`, каждый элемент в форме `behavior`, без него встроенного содержимого у набора нет.

## <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/remote.mrs
```

Тип: строка; содержимое читается по `format` и толкуется по `behavior`, интервал обновления задаёт [`interval`](#interval) элемента, обязательно при `type: http` или опущенном `type`, без него удалённого содержимого у набора нет.

## <span class="concord-new-field">interval</span> {#interval}

```yaml
    interval: 86400
```

Тип: целое число (секунды), действует только на удалённое содержимое; без него интервал обновления — значение хоста по умолчанию, `0` — без обновлений.
