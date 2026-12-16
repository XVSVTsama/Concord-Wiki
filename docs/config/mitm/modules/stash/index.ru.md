---
description: "Переопределения Stash MITM в Concord (.stoverride): ключи верхнего уровня, arguments, http, cron, rules, dns и hosts."
---

# <span class="concord-new-title">Перезаписи Stash</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#stash}

Переопределение Stash — документ YAML. Один документ YAML может
содержать хосты для расшифровки, перезаписи URL и
заголовков/тел, скрипты, правила, DNS и hosts, а также
объявления `arguments`; значения аргументов выбираются при
включении переопределения.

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

В примере — аргумент `select` с именем `region` (`default` —
`HK`), хост `mitm` `*.example.com`, `reject` в `url-rewrite`,
скрипт `clean` на ответах API и одно правило `REJECT`. У
`clean` задан `require-body: true`, а сам скрипт дан через
`script-providers.clean.url`.

Файл без строк заголовков разделов, на верхнем уровне которого
есть один из ключей `http`, `script-providers`, `cron`,
`rules`, `tiles`, `dns`, `hosts`, действует как
переопределение Stash.

## <span class="concord-new-field">Ключи верхнего уровня</span> {#top-level}

`arguments`, `http`, `cron`, `rule-providers`, `script-providers`, `dns` и `hosts` — сопоставления, а `rules` — список; каждый ключ по умолчанию пуст.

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
