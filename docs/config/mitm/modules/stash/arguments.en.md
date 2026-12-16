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
and its value is a mapping with the keys below; references
are covered in [Filling ${args.<name>}](#args-fill).

| Name | Values | Default | Notes |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | Control form |
| `title` | String | Empty | Title |
| `description` | String | Empty | Description |
| `default` | Any scalar | Empty; `false` for `switch` | The default when no value is given |
| `options` | List | Empty | The `select` choices |
| `value-type` | `integer` | — | With `integer`, the argument value is a number |

## <span class="concord-new-field">Control form (type)</span> {#type}

Values: `input`, `select`, `switch`. Omitted: `input`.

```yaml
    type: select
```

`type` sits inside each argument declaration and sets the
control form and the value's type: `input` is text entry,
`select` picks one of [`options`](#options), and `switch`
has a boolean value. A `switch` and a number argument keep
their boolean/number type at a whole-string reference (see
[Filling](#args-fill)); other arguments have string values.

## <span class="concord-new-field">Title (title)</span> {#title}

Type: string. Omitted: empty.

```yaml
    title: Region
```

`title` is the argument's title, independent of the argument
name (the key under `arguments`): references write the
argument name, and `title` only accompanies the declaration;
it takes no part in matching `${args.<name>}`.

## <span class="concord-new-field">Description (description)</span> {#description}

Type: string. Omitted: empty.

```yaml
    description: Region code
```

`description` is the argument's descriptive text, in the same
declaration as `title`. It changes neither the argument value
nor reference matching.

## <span class="concord-new-field">Default value (default)</span> {#default}

Type: any scalar (string, number, boolean). Omitted: empty; `false` when `type: switch`.

```yaml
    default: HK
```

`default` is the argument's value when none is chosen; a
chosen value takes precedence. A `switch` default is written
`true` / `false`; a number argument's default is a number,
as `3` for `retries` above.

## <span class="concord-new-field">Options (options)</span> {#options}

Type: list. Omitted: empty.

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

`options` gives the choices for `type: select`, in order.
Each entry is written as `{value, label}` or as a bare value;
in `{value, label}`, `value` is the option value and `label`
its label text. When all options are integers, the argument
value is a number, of number type at a whole-string reference.

## <span class="concord-new-field">Value type (value-type)</span> {#value-type}

Values: `integer`. Omitted: the value is a string (except a `select` whose `options` are all integers).

```yaml
    value-type: integer
```

`value-type: integer` makes the argument's value a number:
a whole-string reference ends as a number, and a reference
inside a string as the number's text. It sits beside `type`
in the same declaration, commonly with `input`, as in
`retries` above.

## <span class="concord-new-field">Filling ${args.<name>}</span> {#args-fill}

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

The whole string is one reference, as in `timeout: "${args.retries}"`: The final value keeps the argument's type: a `switch` is a boolean, a number argument a number, the rest a string.

A reference inside a string, as in `https://${args.region}.example.com/`: That place is the value as text.

`${args.<name>|json}`: that place is the value's JSON form: a quoted string, or the boolean/number as JSON.

`$${args.<name>}`: The final content is the literal text `${args.<name>}`.

An undeclared reference: The final content remains the reference text.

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
