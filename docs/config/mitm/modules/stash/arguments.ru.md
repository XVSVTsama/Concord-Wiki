# <span class="concord-new-title">arguments</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#arguments}

`arguments` — сопоставление имён аргументов с объявлениями;
значения аргументов выбираются при включении переопределения:

```yaml
arguments:
  region:
    type: select
    title: Region
    default: HK
    options:
      - value: HK
        label: Hong Kong
      - JP
  retries:
    type: input
    value-type: integer
    default: 3
  verbose:
    type: switch
```

В примере — три значения `type`: `select`, `input` и `switch`.

| Имя | Значения | По умолчанию | Примечания |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | Форма элемента управления |
| `title` | Строка | Пусто | Заголовок |
| `description` | Строка | Пусто | Описание |
| `default` | Любой скаляр | Пусто; `false` для `switch` | Значение по умолчанию, когда значение не дано |
| `options` | Список | Пусто | Варианты `select` |
| `value-type` | `integer` | — | При `integer` значение аргумента — число |

- Каждая запись `options` пишется как `{value, label}` или как
  голое значение; в `{value, label}` значение варианта — `value`.
- Когда все варианты — целые числа, значение аргумента — число.

## Подстановка ${args.<имя>} {#args-fill}

Итоговое содержимое на месте ссылки `${args.<имя>}` —
выбранное значение, а когда значение не выбрано — объявленный
`default`:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

| Форма | Примечания |
|---|---|
| Вся строка — одна ссылка, как в `timeout: "${args.retries}"` | Итоговое значение сохраняет тип аргумента: `switch` — логическое значение, числовой аргумент — число, остальные — строку |
| Ссылка внутри строки, как в `https://${args.region}.example.com/` | На этом месте — значение как текст |
| `${args.<имя>\|json}` | На этом месте — JSON-форма значения |
| `$${args.<имя>}` | Итоговое содержимое — буквальный текст |
| Необъявленная ссылка | Итоговое содержимое остаётся текстом ссылки |

## Якоря YAML и ключи слияния {#yaml-anchors}

Итоговое содержимое на месте псевдонима (`*имя`) — содержимое
на месте его якоря (`&имя`); ключ слияния (`<<`) вносит ключи
сливаемого сопоставления в текущее сопоставление:

```yaml
http:
  script:
    - &clean
      name: clean
      type: response
      match: ^https://api\.example\.com/
    - <<: *clean
      name: clean-copy
```

Вторая запись выше в итоге — `name: clean-copy`,
`type: response` и `match` записи с якорем. Значение ключа
слияния — сопоставление или список сопоставлений; одноимённый
ключ в итоге имеет явно записанное значение, а при списке
сопоставлений — значение более раннего сопоставления.
