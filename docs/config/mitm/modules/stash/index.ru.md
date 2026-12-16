---
description: "Переопределения Stash MITM в Concord (.stoverride): ключи верхнего уровня, arguments, http, cron, rules, dns и hosts."
---

# <span class="concord-new-title">Перезаписи Stash</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#stash}

## <span class="concord-new-title">Документ YAML</span> {#yaml-document}

```yaml
name: Example
```

Переопределение Stash — документ YAML. Один документ YAML может содержать ключи верхнего уровня ниже.

## <span class="concord-new-title">Объявления `arguments`</span> {#arguments-declaration}

```yaml
arguments:
  region:
    type: select
```

Один документ YAML может содержать объявления `arguments`. Значения аргументов выбираются при включении переопределения.

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

### <span class="concord-new-title">`region`</span> {#example-region}

```yaml
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
```

В примере — аргумент `select` с именем `region`. Его `default` — `HK`.

### <span class="concord-new-title">`*.example.com`</span> {#example-mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

Хост `mitm` в примере — `*.example.com`.

### <span class="concord-new-title">`reject`</span> {#example-reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

`url-rewrite` в примере — `reject`.

### <span class="concord-new-title">`clean`</span> {#example-clean}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

Скрипт `clean` — на ответах API. У него задан `require-body: true`, а сам скрипт дан через `script-providers.clean.url`.

### <span class="concord-new-title">Правило `REJECT`</span> {#example-reject-rule}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

В примере одно правило `REJECT`.

## <span class="concord-new-title">Действующая форма</span> {#effective-form}

```yaml
http:
rules:
dns:
hosts:
```

Файл без строк заголовков разделов, на верхнем уровне которого есть один из ключей `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`, действует как переопределение Stash.

## <span class="concord-new-field">Ключи верхнего уровня</span> {#top-level}

```yaml
arguments:
http:
cron:
rule-providers:
script-providers:
dns:
hosts:
```

Ключи выше — сопоставления.

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`rules` — список. Каждый ключ по умолчанию пуст.

## <span class="concord-new-title">Параметры переопределения</span> {#arguments}

`arguments` содержит объявления аргументов, якоря YAML и ключи
слияния. [Параметры переопределения](arguments.md)

## <span class="concord-new-title">HTTP-движок</span> {#http}

`http` содержит хосты, перезаписи, mock и скрипты.
[HTTP-движок](http.md)

## <span class="concord-new-title">Задачи по расписанию и управление скриптами</span> {#cron}

`cron` содержит скрипты по расписанию; [`script-providers`](cron.md#script-providers)
содержит источники скриптов.
[Задачи по расписанию и управление скриптами](cron.md)

## <span class="concord-new-title">Правила и наборы правил</span> {#rules}

`rules` содержит строки правил; [`rule-providers`](rules.md#rule-providers) содержит
объявления наборов правил. [Правила и наборы правил](rules.md)

## <span class="concord-new-title">Служба DNS и hosts</span> {#dns}

`dns` содержит списки DNS; [`hosts`](dns.md#hosts) содержит разрешение доменов.
[Служба DNS и hosts](dns.md)
