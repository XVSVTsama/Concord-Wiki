# <span class="concord-new-title">Override parameters</span> <span class="concord-new-badge">✦ New in Concord</span> {#arguments}

`arguments` maps argument names to declarations; argument
values are chosen when the override is enabled:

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

The example contains the three `type` values `select`, `input`
and `switch`. Each argument name is a key of `arguments`,
and its value is a mapping with the keys in the sections below; references
are covered in [`${args.region}`](#args-fill).

## <span class="concord-new-field">type</span> {#type}

Values: `input`, `select`, `switch`. Omitted: `input`.

```yaml
    type: select
```

`type` sits inside each argument declaration and sets the control form and the value's type. A `switch` and a number argument keep their boolean/number type at a whole-string reference (see [filling](#args-fill)); other arguments have string values.

### <span class="concord-new-title">input</span> {#input}

```yaml
  retries:
    type: input
    value-type: integer
    default: 3
```

`input` is text entry.

### <span class="concord-new-title">select</span> {#select}

```yaml
  region:
    type: select
    default: HK
    options: [HK, JP]
```

`select` picks one of [`options`](#options).

### <span class="concord-new-title">switch</span> {#switch}

```yaml
  verbose:
    type: switch
```

`switch` has a boolean value.

## <span class="concord-new-field">title</span> {#title}

Type: string. Omitted: empty.

```yaml
    title: Region
```

`title` is the argument's title, independent of the argument
name (the key under `arguments`): references write the
argument name, and `title` only accompanies the declaration;
it takes no part in matching `${args.<name>}`.

## <span class="concord-new-field">description</span> {#description}

Type: string. Omitted: empty.

```yaml
    description: Region code
```

`description` is the argument's descriptive text, in the same
declaration as `title`. It changes neither the argument value
nor reference matching.

## <span class="concord-new-field">default</span> {#default}

Type: any scalar (string, number, boolean). Omitted: empty; `false` when `type: switch`.

```yaml
    default: HK
```

`default` is the argument's value when none is chosen; a
chosen value takes precedence. A `switch` default is written
`true` / `false`; a number argument's default is a number,
as `3` for `retries` above.

## <span class="concord-new-field">options</span> {#options}

Type: list. Omitted: empty.

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

`options` gives the choices for `type: select`, in order. Each entry is written as `{value, label}` or as a bare value. When all options are integers, the argument value is a number, of number type at a whole-string reference.

### <span class="concord-new-title">value</span> {#options-value}

```yaml
      - value: HK
        label: Hong Kong
```

`value` is the option value.

### <span class="concord-new-title">label</span> {#options-label}

```yaml
      - value: HK
        label: Hong Kong
```

`label` is the entry's label text.

## <span class="concord-new-field">value-type</span> {#value-type}

Values: `integer`. Omitted: the value is a string (except a `select` whose `options` are all integers).

```yaml
    value-type: integer
```

It sits beside `type` in the same declaration, commonly with `input`, as in `retries` above.

### <span class="concord-new-title">integer</span> {#integer}

```yaml
    value-type: integer
```

`value-type: integer` makes the argument's value a number: a whole-string reference ends as a number, and a reference inside a string as the number's text.

## <span class="concord-new-field">${args.region}</span> {#args-fill}

The final content at an `${args.<name>}` reference is the
chosen value, or the declared `default` when no value is
chosen:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

References occur in mapping values and in list items'
strings, including nested mappings and lists; mapping keys
are not filled. One string may contain several references,
each replaced in place.

### <span class="concord-new-title">`timeout: "${args.retries}"`</span> {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

The final value keeps the argument's type: a `switch` is a boolean, a number argument a number, the rest a string.

### <span class="concord-new-title">`argument: "region=${args.region}"`</span> {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

That place is the value as text.

### <span class="concord-new-title">`${args.region|json}`</span> {#args-json}

```yaml
      argument: "${args.region|json}"
```

That place is the value's JSON form: a quoted string, or the boolean/number as JSON.

### <span class="concord-new-title">`$${args.region}`</span> {#args-escaped}

```yaml
      argument: "$${args.region}"
```

The final content is the literal text `${args.region}`.

### <span class="concord-new-title">`${args.undeclared}`</span> {#args-undeclared}

```yaml
      argument: "${args.undeclared}"
```

An undeclared reference remains the reference text.

## YAML anchors and merge keys {#yaml-anchors}

The final content at an alias (`*name`) is the content at its
anchor (`&name`); a merge key (`<<`) brings the merged
mapping's keys into the current mapping:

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

The second entry above ends as `name: clean-copy`,
`type: response` and the anchor entry's `match`. A merge
key's value is a mapping or a list of mappings; a key written
explicitly wins, and with a list of mappings the earlier
mapping's value wins.
