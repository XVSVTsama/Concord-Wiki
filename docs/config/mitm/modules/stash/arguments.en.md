# <span class="concord-new-title">arguments</span> <span class="concord-new-badge">✦ New in Concord</span> {#arguments}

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
and `switch`.

| Name | Values | Default | Notes |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | Control form |
| `title` | String | Empty | Title |
| `description` | String | Empty | Description |
| `default` | Any scalar | Empty; `false` for `switch` | The default when no value is given |
| `options` | List | Empty | The `select` choices |
| `value-type` | `integer` | — | With `integer`, the argument value is a number |

- Each `options` entry is written as `{value, label}` or as a
  bare value; in `{value, label}`, `value` is the option value.
- When all options are integers, the argument value is a
  number.

## Filling ${args.<name>} {#args-fill}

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

| Form | Notes |
|---|---|
| The whole string is one reference, as in `timeout: "${args.retries}"` | The final value keeps the argument's type: a `switch` is a boolean, a number argument a number, the rest a string |
| A reference inside a string, as in `https://${args.region}.example.com/` | That place is the value as text |
| `${args.<name>\|json}` | That place is the value's JSON form |
| `$${args.<name>}` | The final content is literal text |
| An undeclared reference | The final content remains the reference text |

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

The second entry above finally is `name: clean-copy`,
`type: response` and the anchored entry's `match`. A merge
key's value is a mapping or a list of mappings; a same-named
key finally has the explicitly written value, or, with a list
of mappings, the earlier mapping's value.
