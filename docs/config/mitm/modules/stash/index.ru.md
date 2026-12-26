---
description: "Переопределения Stash MITM в Concord (.stoverride): ключи верхнего уровня и описание arguments, http, cron, rules, dns и hosts."
---

# Переопределения Stash {#stash}

Файл переопределения Stash — это документ YAML, который может объединять несколько ключей верхнего уровня. Необъявленные ключи не переопределяют целевую конфигурацию; `arguments` объявляет заполняемые параметры текущего переопределения и строит форму параметров, а в теле на эти параметры можно ссылаться через `${args.*}`:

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

Для файла без строк-разделов вида `[имя раздела]` достаточно любого из ключей `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts` на верхнем уровне YAML, чтобы он был разобран как переопределение Stash. `tiles` предназначен только для интерфейса приложения и игнорируется модулем.

## Ключи верхнего уровня {#top-level}

```yaml
arguments:
http:
cron:
rule-providers:
script-providers:
dns:
hosts:
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
tiles: [] # только для интерфейса приложения; модуль игнорирует
```

`rules` задаётся списком; не указанные ключи не переопределяют существующую конфигурацию.

- [Параметры переопределения](arguments.md): объявления параметров `arguments`, якоря YAML и ключи слияния
- HTTP-движок: `http` охватывает хосты MITM, перезапись URL/заголовков/тела, mock и скрипты, см. [mitm](mitm.md), [force-http-engine](force-http-engine.md), [url-rewrite](url-rewrite.md), [header-rewrite](header-rewrite.md), [body-rewrite](body-rewrite.md), [mock](mock.md), [script](script.md)
- [Задачи по расписанию](cron.md): скрипты по расписанию `cron`
- [Управляемые скрипты](script-providers.md): источники скриптов [`script-providers`](script-providers.md#script-providers)
- [Правила](rules.md): строки правил `rules`
- [Наборы правил](rule-providers.md): объявления наборов правил [`rule-providers`](rule-providers.md#rule-providers)
- [Служба DNS](dns.md): списки DNS `dns`
- [Hosts](hosts.md): разрешение доменов [`hosts`](hosts.md#hosts)
