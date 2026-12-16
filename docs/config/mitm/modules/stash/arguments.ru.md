# <span class="concord-new-title">Параметры переопределения</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#arguments}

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
Каждое имя аргумента — ключ `arguments`, а его значение —
сопоставление с ключами из разделов ниже; ссылки описаны в разделе
[`${args.region}`](#args-fill).

## <span class="concord-new-field">type</span> {#type}

Значения: `input`, `select`, `switch`. Опущен: `input`.

```yaml
    type: select
```

`type` находится внутри каждого объявления аргумента и задаёт форму элемента управления и тип значения. `switch` и числовой аргумент сохраняют логический/числовой тип в ссылке, составляющей всю строку (см. [подстановку](#args-fill)); у остальных аргументов значения строковые.

### <span class="concord-new-title">input</span> {#input}

```yaml
  retries:
    type: input
    value-type: integer
    default: 3
```

`input` — ввод текста.

### <span class="concord-new-title">select</span> {#select}

```yaml
  region:
    type: select
    default: HK
    options: [HK, JP]
```

`select` — выбор одного из [`options`](#options).

### <span class="concord-new-title">switch</span> {#switch}

```yaml
  verbose:
    type: switch
```

`switch` — логическое значение.

## <span class="concord-new-field">title</span> {#title}

Тип: строка. Опущен: пусто.

```yaml
    title: Region
```

`title` — заголовок аргумента, независимый от имени аргумента
(ключа под `arguments`): в ссылках пишется имя аргумента, а
`title` только сопровождает объявление и не участвует в
сопоставлении `${args.<имя>}`.

## <span class="concord-new-field">description</span> {#description}

Тип: строка. Опущен: пусто.

```yaml
    description: Region code
```

`description` — поясняющий текст аргумента, в том же
объявлении, что и `title`. Он не меняет ни значение
аргумента, ни сопоставление ссылок.

## <span class="concord-new-field">default</span> {#default}

Тип: любой скаляр (строка, число, логическое значение). Опущен: пусто; при `type: switch` — `false`.

```yaml
    default: HK
```

`default` — значение аргумента, когда значение не выбрано;
выбранное значение имеет приоритет. Значение `switch` по
умолчанию пишется `true` / `false`; у числового аргумента —
число, как `3` у `retries` выше.

## <span class="concord-new-field">options</span> {#options}

Тип: список. Опущен: пусто.

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

`options` даёт варианты для `type: select`, по порядку. Каждая запись пишется как `{value, label}` или как голое значение. Когда все варианты — целые числа, значение аргумента — число, числового типа в ссылке, составляющей всю строку.

### <span class="concord-new-title">value</span> {#options-value}

```yaml
      - value: HK
        label: Hong Kong
```

`value` — значение варианта.

### <span class="concord-new-title">label</span> {#options-label}

```yaml
      - value: HK
        label: Hong Kong
```

`label` — текст подписи записи.

## <span class="concord-new-field">value-type</span> {#value-type}

Значения: `integer`. Опущен: значение — строка (кроме `select`, у которого все `options` — целые числа).

```yaml
    value-type: integer
```

Он находится рядом с `type` в том же объявлении, обычно вместе с `input`, как у `retries` выше.

### <span class="concord-new-title">integer</span> {#integer}

```yaml
    value-type: integer
```

`value-type: integer` делает значение аргумента числом: ссылка, составляющая всю строку, в итоге — число, а ссылка внутри строки — текст числа.

## <span class="concord-new-field">${args.region}</span> {#args-fill}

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

Ссылки встречаются в значениях сопоставлений и в строках
элементов списков, включая вложенные сопоставления и списки;
ключи сопоставлений не подставляются. Одна строка может
содержать несколько ссылок, каждая заменяется на месте.

### <span class="concord-new-title">`timeout: "${args.retries}"`</span> {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

Итоговое значение сохраняет тип аргумента: `switch` — логическое значение, числовой аргумент — число, остальные — строку.

### <span class="concord-new-title">`argument: "region=${args.region}"`</span> {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

На этом месте — значение как текст.

### <span class="concord-new-title">`${args.region|json}`</span> {#args-json}

```yaml
      argument: "${args.region|json}"
```

На этом месте — JSON-форма значения: строка в кавычках либо логическое значение/число как JSON.

### <span class="concord-new-title">`$${args.region}`</span> {#args-escaped}

```yaml
      argument: "$${args.region}"
```

Итоговое содержимое — буквальный текст `${args.region}`.

### <span class="concord-new-title">`${args.undeclared}`</span> {#args-undeclared}

```yaml
      argument: "${args.undeclared}"
```

Необъявленная ссылка остаётся текстом ссылки.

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
