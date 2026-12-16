# <span class="concord-new-title">Параметры переопределения</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#arguments}

`arguments` — сопоставление имён параметров с объявлениями, каждое имя — ключ, значение которого — сопоставление ключей ниже, значения выбираются при включении переопределения, ссылки пишутся как [`${args.region}`](#args-fill):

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

## <span class="concord-new-field">type</span> {#type}

```yaml
    type: select
```

Значения: `input`, `select`, `switch`, без него — `input`; значение `switch` логическое, `switch` и числовые параметры в ссылках на всю строку сохраняют логический/числовой тип, остальные параметры — строки, см. [заполнение](#args-fill).

## <span class="concord-new-field">title</span> {#title}

```yaml
    title: Region
```

Тип: строка, без него пустая; заголовок параметра, независимый от его имени, в ссылках пишется имя, `title` в сопоставлении `${args.<имя>}` не участвует.

## <span class="concord-new-field">description</span> {#description}

```yaml
    description: Регион
```

Тип: строка, без него пустая; не меняет ни значение параметра, ни сопоставление ссылок.

## <span class="concord-new-field">default</span> {#default}

```yaml
    default: HK
```

Тип: любой скаляр (строка, число, логическое), без него пустой, при `type: switch` — `false`; значение параметра, когда ничего не выбрано, выбранное значение имеет приоритет.

## <span class="concord-new-field">options</span> {#options}

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

Тип: список, без него пустой; задаёт варианты `type: select` в порядке вариантов, каждый элемент — скаляр или `{value, label}`, а когда все варианты целые, значение параметра — число, числового типа в ссылках на всю строку.

## <span class="concord-new-field">value-type</span> {#value-type}

```yaml
    value-type: integer
```

Значения: `integer`, без него значение параметра — строка (кроме `select`, все `options` которого целые); `value-type: integer` делает значение числом: числом в ссылках на всю строку и текстом числа внутри строки.

## <span class="concord-new-field">${args.region}</span> {#args-fill}

Ссылка `${args.<имя>}` в итоге — выбранное значение, а когда ничего не выбрано — объявленный `default`; ссылки встречаются в строках в значениях сопоставлений и элементах списков, вложенные сопоставления и списки заполняются так же, имена ключей сопоставлений не заполняются, одна строка может содержать несколько ссылок, подставляемых по очереди:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

### <span class="concord-new-title">Ссылки на всю строку</span> {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

Итоговое значение сохраняет тип параметра: логическое для `switch`, число для числовых параметров, иначе строка.

### <span class="concord-new-title">Ссылки внутри строки</span> {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

Это место — текст значения.

### <span class="concord-new-title">`${args.region|json}`</span> {#args-json}

```yaml
      argument: "${args.region|json}"
```

Это место — форма значения в JSON: строки в кавычках, логические и числа — в их форме JSON.

### <span class="concord-new-title">`$${args.region}`</span> {#args-escaped}

```yaml
      argument: "$${args.region}"
```

В итоге — буквальный текст `${args.region}`.

### <span class="concord-new-title">`${args.undeclared}`</span> {#args-undeclared}

```yaml
      argument: "${args.undeclared}"
```

Необъявленная ссылка в итоге остаётся текстом этой ссылки.

## Якоря YAML и ключи слияния {#yaml-anchors}

Алиас (`*имя`) в итоге — содержимое у якоря (`&имя`); ключ слияния (`<<`) вносит ключи сливаемого сопоставления в текущее, его значение — сопоставление или список сопоставлений:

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

Второй элемент выше в итоге — `name: clean-copy` плюс `type` и `match` якоря; одноимённый ключ берёт явно записанное значение, при списке сопоставлений — значение более раннего сопоставления.
