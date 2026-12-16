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

## <span class="concord-new-title">Имена аргументов</span> {#argument-name}

```yaml
arguments:
  region:
    type: select
  retries:
    type: input
  verbose:
    type: switch
```

В примере — три значения `type`: `select`, `input` и `switch`. Каждое имя аргумента — ключ `arguments`, а его значение — сопоставление с ключами из разделов ниже.

Ссылки описаны в разделе [`${args.region}`](#args-fill).

## <span class="concord-new-field">type</span> {#type}

Значения: `input`, `select`, `switch`. Опущен: `input`.

```yaml
    type: select
```

`type` находится внутри каждого объявления аргумента и задаёт форму элемента управления и тип значения.

### <span class="concord-new-title">Тип в ссылке, составляющей всю строку</span> {#type-whole-string}

```yaml
      timeout: "${args.retries}"
```

`switch` и числовой аргумент сохраняют логический/числовой тип в ссылке, составляющей всю строку (см. [подстановку](#args-fill)). У остальных аргументов значения строковые.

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

`title` — заголовок аргумента, независимый от имени аргумента (ключа под `arguments`).

### <span class="concord-new-title">Имя аргумента в `${args.region}`</span> {#title-reference-name}

```yaml
      argument: "region=${args.region}"
```

В ссылках пишется имя аргумента. `title` только сопровождает объявление и не участвует в сопоставлении `${args.<имя>}`.

## <span class="concord-new-field">description</span> {#description}

Тип: строка. Опущен: пусто.

```yaml
    description: Region code
```

`description` — поясняющий текст аргумента, в том же объявлении, что и `title`.

### <span class="concord-new-title">`description: Region code`</span> {#description-effect}

```yaml
    description: Region code
```

Он не меняет ни значение аргумента, ни сопоставление ссылок.

## <span class="concord-new-field">default</span> {#default}

Тип: любой скаляр (строка, число, логическое значение). Опущен: пусто; при `type: switch` — `false`.

```yaml
    default: HK
```

`default` — значение аргумента, когда значение не выбрано. имеет приоритет.

### <span class="concord-new-title">`default: true`</span> {#default-switch}

```yaml
  verbose:
    type: switch
    default: true
```

Значение `switch` по умолчанию пишется `true` / `false`.

### <span class="concord-new-title">`default: 3`</span> {#default-number}

```yaml
  retries:
    type: input
    value-type: integer
    default: 3
```

У числового аргумента значение по умолчанию — число, как `3` у `retries` выше.

## <span class="concord-new-field">options</span> {#options}

Тип: список. Опущен: пусто.

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

`options` даёт варианты для `type: select`, по порядку.

### <span class="concord-new-title">`{value, label}`</span> {#options-entry-forms}

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

Каждая запись пишется как `{value, label}` или как голое значение.

### <span class="concord-new-title">`options` из целых чисел</span> {#options-integer}

```yaml
    options: [1, 2]
```

Когда все варианты — целые числа, значение аргумента — число. В ссылке, составляющей всю строку, оно числового типа.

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

```yaml
  retries:
    type: input
    value-type: integer
```

Он находится рядом с `type` в том же объявлении, обычно вместе с `input`, как у `retries` выше.

### <span class="concord-new-title">integer</span> {#integer}

```yaml
    value-type: integer
```

`value-type: integer` делает значение аргумента числом.

#### <span class="concord-new-title">Ссылка, составляющая всю строку</span> {#integer-whole-string}

```yaml
      timeout: "${args.retries}"
```

Ссылка, составляющая всю строку, в итоге — число.

#### <span class="concord-new-title">Ссылка внутри строки</span> {#integer-in-string}

```yaml
      argument: "retries=${args.retries}"
```

Ссылка внутри строки — текст числа.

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

### <span class="concord-new-title">Значения сопоставлений и элементы списков</span> {#args-fill-places}

```yaml
      argument: "region=${args.region}"
```

Ссылки встречаются в значениях сопоставлений и в строках элементов списков. Во вложенных сопоставлениях и списках подстановка та же.

### <span class="concord-new-title">Ключи сопоставлений</span> {#args-fill-keys}

```yaml
  region:
    type: select
```

Ключи сопоставлений не подставляются.

### <span class="concord-new-title">Несколько ссылок в одной строке</span> {#args-fill-multiple}

```yaml
      argument: "${args.region}-${args.region}"
```

Одна строка может содержать несколько ссылок, каждая заменяется на месте.

### <span class="concord-new-title">`timeout: "${args.retries}"`</span> {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

Итоговое значение сохраняет тип аргумента.

```yaml
  verbose:
    type: switch
  retries:
    type: input
    value-type: integer
  region:
    type: select
```

`switch` — логическое значение, числовой аргумент — число, остальные — строку.

### <span class="concord-new-title">`argument: "region=${args.region}"`</span> {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

На этом месте — значение как текст.

### <span class="concord-new-title">`${args.region|json}`</span> {#args-json}

```yaml
      argument: "${args.region|json}"
```

На этом месте — JSON-форма значения.

```yaml
      argument: "${args.region|json}"
```

Строка — в кавычках. Логическое значение и число — как JSON.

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

### <span class="concord-new-title">Итоговая форма `<<: *clean`</span> {#yaml-merge-result}

```yaml
    - name: clean-copy
      type: response
      match: ^https://api\.example\.com/
```

Вторая запись выше в итоге — `name: clean-copy`, `type: response` и `match` записи с якорем.

### <span class="concord-new-title">Значение ключа слияния</span> {#yaml-merge-value}

```yaml
    - <<: *clean
      name: clean-copy
```

Значение ключа слияния — сопоставление или список сопоставлений.

### <span class="concord-new-title">Одноимённые ключи</span> {#yaml-merge-same-key}

```yaml
    - <<: *clean
      name: clean-copy
```

Одноимённый ключ в итоге имеет явно записанное значение. При списке сопоставлений — значение более раннего сопоставления.