---
description: "Переопределения Stash MITM в Concord (.stoverride): ключи верхнего уровня http, cron, rules, dns и другие."
---

# <span class="concord-new-title">Перезаписи Stash (.stoverride)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#stash}

Ключи отображения верхнего уровня: `name`, `desc`, `icon`, `category`, `author`, `homepage`;
`openUrl`, `manual`, `date` и `version` не сохраняются, а `arguments-version` не имеет эффекта.

`arguments` — сопоставление имён аргументов объявлениям: `type` записывается `input`, `select` или `switch`
(другие значения или отсутствие читаются как `input`), вместе с `title`, `description`, `default`,
`options` (каждая запись — `{value, label}` или напрямую значение) и `value-type: integer`.
Когда все параметры целочисленны или задан `value-type: integer`, аргумент читается как число;
`switch` без `default` по умолчанию равен `false`. Аргументы, объявление которых не является сопоставлением, пропускаются.
Кроме ключей отображения, `${args.<имя>}` во всех значениях заполняется перед чтением:
когда вся строка — одна ссылка, тип аргумента сохраняется; ссылки внутри строки заполняются текстом;
`${args.<имя>|json}` заполняет JSON, а `$${args.<имя>}` — буквальный текст;
необъявленные ссылки сохраняются как есть. Ключи сопоставлений не заполняются.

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

На верхнем уровне читаются только `http`, `cron`, `rules`, `rule-providers`, `script-providers`,
`dns`, `hosts` и `arguments`. `proxies`, `proxy-groups` и `proxy-providers`
не действуют, `tiles` не действует, а неперечисленные ключи верхнего уровня не действуют.

- ***`http`*** значение каждого ключа — список. Каждая запись `mitm` — один хост:
  без порта это 443, `:*` означает все порты, а `:<порт>` ограничивает порт.
  Каждая запись `force-http-engine` — один хост, как в `force-http-engine-hosts`.
  Каждая запись `url-rewrite` (или `rewrite`) — `<регулярное выражение URL> [<замена>] <тип>`;
  читаемые типы: `reject`, `reject-200`, `reject-img`, `reject-dict`,
  `reject-array` (замену можно опустить или записать `-`), `302`, `307`,
  `transparent`, `header` (последние четыре требуют замену).
  Каждая запись `header-rewrite` —
  `<регулярное выражение URL> request-add|request-del|request-replace|request-replace-regex <имя> [значение]`
  или та же форма с `response-…`; значение `add`/`replace` берёт оставшийся текст до конца строки,
  а за `replace-regex` следуют `<регулярное выражение> <замена>`.
  Каждая запись `body-rewrite` — `<регулярное выражение URL> request-<действие> …` или `response-<действие> …`;
  читаемые действия: `replace-regex` (регулярное выражение и замена парами), `jq` (за ним выражение jq),
  `json-add`, `json-replace` (пути ключей и значения парами), `json-del` (пути ключей);
  пути ключей как в Loon. `json-add` записывает только отсутствующие пути или пути `null`;
  `json-replace` и `json-del` затрагивают только пути, не равные ни `null`, ни `false`.
  Каждая запись `mock` — сопоставление: `match` (регулярное выражение URL, обязательно), `text` или `base64`
  (если даны оба, берётся `base64`), `status-code` (по умолчанию 200),
  `headers` (имена — значениям или спискам значений, перекрывают `Content-Type` по умолчанию).
  Каждая запись `script` — сопоставление: `name` (обязательно), `type` (`request`/`response`;
  другие значения не действуют), `match` (регулярное выражение URL, обязательно), `require-body`, `binary-mode`,
  `max-size`, `timeout`, `argument` (строка).
  Значения не-списки под `http` не действуют; среди них `ca` и `ca-passphrase` управляются хостом и не читаются;
  каждая запись неперечисленных ключей-списков не действует.
- ***`cron`*** читает только список `script`; каждая запись как в `http.script`,
  выражение задаётся через `cron` (обязательно); `type` и `match` не читаются.
  Другие ключи под `cron` не действуют.
- ***`script-providers`*** задаёт источники по имени скрипта: `url` или `path`
  (если даны оба, берётся `url`), либо `payload` (полный текст скрипта);
  остальные ключи, такие как `interval`, не читаются. Скрипт, не находящий провайдера с тем же именем, не действует.
- ***`rules`*** каждая запись — одна строка правила, синтаксис как у `[Rule]` Surge.
- ***`rule-providers`*** объявляет провайдеров правил по имени, на них ссылаются в `rules` как
  `RULE-SET,<имя>,<политика>`. `behavior` обязателен и читает `domain`, `ipcidr`,
  `classical`; `format` читает `yaml` (по умолчанию), `text`, `mrs`
  (`classical` нельзя сочетать с `mrs`). При `type: inline` `payload` — список:
  для `classical` каждая запись — одно правило без политики; для `domain` каждая запись — один домен;
  для `ipcidr` каждая запись — один CIDR. При `type: http` или опущенном `type` должен быть задан `url`;
  `interval` — интервал обновления в секундах. `type: file` и другие типы не действуют.
- ***`dns`*** читает только `nameserver`, `default-nameserver`, `fake-ip-filter`
  (список или одно значение) и `nameserver-policy` (домены — серверу или списку серверов);
  остальные ключи не действуют. Формы серверов как в `[General]` Surge.
