# Override parameters {#arguments}

`arguments` declares the parameters an override accepts and generates the parameter form from them. These declarations do not enter the final configuration; the override body references parameters through `${args.<parameter name>}`. The order in which parameters are written in the mapping is their display order in the form:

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

## type {#type}

```yaml
    type: select
```

Values: `input`, `select`, or `switch`; when omitted it is `input`. The three types correspond to a text box, a single-choice list, and a toggle, respectively; a switch's value is a boolean.

## title {#title}

```yaml
    title: Region
```

Type: string; empty when omitted. It is the parameter's display title, independent of the parameter name: body references use the parameter name, and `title` does not take part in resolving `${args.<name>}`.

## description {#description}

```yaml
    description: Region
```

Type: string; empty when omitted. It is only for interface help and changes neither the parameter value nor reference matching.

## default {#default}

```yaml
    default: HK
```

Type: a scalar such as a string, number, or boolean, stored as text after reading; when omitted it is an empty string, and with `type: switch` it is `false`. The default is used when the user provides no value; when a value is provided, the user's value takes precedence.

## options {#options}

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

Type: list; empty when omitted. It lists the choices of `type: select`; their written order is the display order. Each item may be a scalar or a `{value, label}` mapping; for a mapping item only `value` is used as the choice value, while `label` is only for display. When all choice values are integers, the parameter is treated as numeric, and whole-string references yield a number.

## value-type {#value-type}

```yaml
    value-type: integer
```

Values: `integer`. When unset, the parameter value is treated as a string, except for a `select` whose options are all integers. When set to `integer`, the parameter value is parsed as a JSON Number: a whole-string reference yields a number, and a reference embedded in text is written as the number's text form; parsing only requires a JSON number, not necessarily an integer.

## ${args.region} {#args-fill}

`${args.<name>}` may appear in values of the override body; key names, metadata display fields, and parameter declarations themselves are not replaced this way. Replacement recurses into mappings and lists and runs only once, so user-provided content is not expanded again:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

### Whole-string reference {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

When a string consists of exactly one reference to a declared parameter, the result keeps the parameter's type: a switch yields a boolean, a numeric parameter yields a JSON number, and the rest yield a string.

### In-string reference {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

When a reference is concatenated with other text, it expands to the text form of the parameter value.

### `${args.region|json}` {#args-json}

```yaml
      argument: "${args.region|json}"
```

`|json` encodes the parameter value as JSON text: strings are quoted with special characters escaped, while booleans and numbers are written as in JSON; this is used for embedding JSON parameters that scripts need.

### `$${args.region}` {#args-escaped}

```yaml
      argument: "$${args.region}"
```

The leading `$$` is used for escaping, ending as the literal `${args.region}`.

### `${args.undeclared}` {#args-undeclared}

```yaml
      argument: "${args.undeclared}"
```

When the reference is not declared in `arguments`, the original text stays unchanged.

## YAML anchors and merge keys {#yaml-anchors}

An alias `*name` expands to the content at the anchor `&name`. The merge key `<<` merges the keys of a source mapping into the current mapping; the source may be a mapping or a list of mappings. Explicitly written keys of the same name take precedence, and when the source is a list, the earlier mapping takes precedence:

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

In the example above, the second item's `name` is `clean-copy`, and it inherits `type` and `match` from the anchor.
