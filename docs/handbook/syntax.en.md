---
description: "Concord configuration syntax: YAML basics, field validation and checking with concord -t."
---

# Configuration syntax

Concord's configuration file is YAML. This page covers only the syntax used when writing a configuration and how to validate it; for the meaning of each field, see the [Configuration](../config/index.md) pages, and for a complete configuration you can adapt, see the [complete example](example.md).

## Basic form

YAML combines three structures: mappings (key–value pairs), lists (ordered items), and scalars (strings, numbers, booleans). The top level of the configuration file is a mapping whose keys are field names:

```yaml
mixed-port: 7890        # scalar: number
mode: rule              # scalar: string
allow-lan: false        # scalar: boolean

dns:                    # mapping: the value is the next level of key–value pairs
  enable: true
  enhanced-mode: fake-ip

rules:                  # list: each item starts with -
  - GEOSITE,cn,DIRECT
  - MATCH,Proxy
```

Indentation determines nesting, and there are only three rules:

- Keys at the same level have the same indentation, and a child level is indented more than its parent (examples on this site consistently use two spaces).
- Indentation can only use spaces, not tab characters (Tab).
- There must be a space after the colon between a key and its value: `mode: rule` is correct, while `mode:rule` is treated as a single string rather than a key–value pair.

Anything starting with `#` is a comment, whether at the start of a line or after a value; a `#` after a value must be preceded by a space, otherwise it belongs to the value itself:

```yaml
log-level: info   # comment: log level
secret: abc#123   # this is not a comment; the secret is abc#123
```

## Strings and quotes {#strings}

Most strings need no quotes. Quotes are required in the following cases (single or double quotes both work):

| Case | Consequence without quotes | How to write it |
|---|---|---|
| Starts with `*`, `&`, `!`, `{`, `}`, `[`, `]`, `,`, `#`, `|`, `>`, `@`, `` ` `` | Treated as a YAML syntax symbol | `'*.example.com'` |
| Contains `: ` (colon plus space) or ends with `:` | Split into a key–value pair | `'name: value'` |
| Contains ` #` (space plus hash) | Everything after the hash is treated as a comment | `'abc #123'` |
| Looks like a boolean or null: `yes`, `no`, `on`, `off`, `true`, `false`, `null`, `~` | May be read as a boolean or null rather than a string | `'on'` |
| Looks like a number but is meant as a string, e.g. an all-digit password | Read as a number | `'123456'` |
| Has leading or trailing spaces | The spaces are stripped | `' abc '` |

Inside single quotes, only the single quote itself needs escaping (write two single quotes, `''`); double quotes support escapes such as `\n` and `\"`. For values such as passwords, subscription URLs, and wildcard domains, when in doubt single quotes are safest:

```yaml
password: 'p@ss: word #1'
fake-ip-filter:
  - '*.lan'
  - '+.example.com'
```

### Multi-line strings

Multi-line text such as certificates and scripts uses block scalars. `|` keeps line breaks, `|-` removes the trailing line break, and `>` folds line breaks into spaces:

```yaml
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      <certificate content>
      -----END CERTIFICATE-----
```

The content of a block scalar is delimited by indentation: lines indented more deeply than the key belong to the string, and blank lines can be kept. An inbound's `certificate` and `private-key` can be given either as a file path inside the home directory or as embedded PEM text like this; see [Inbound](../config/inbound/index.md).

## Two ways to write a list

A block list has one item per line and suits long lists and nested structures; a flow list is written on one line and suits short lists. The two forms are equivalent and can be mixed:

```yaml
# block style
proxies:
  - name: Node 1
    type: ss
  - name: Node 2
    type: ss

# flow style
nameserver: [https://dns.example.com/dns-query, tls://1.1.1.1]
```

In a flow list, strings containing characters such as commas or colons still need quotes. When a list item is a mapping, the first key follows `-` directly and the remaining keys align with the first key (as `type` aligns with `name` in the example above).

## Null values and defaults

Not writing a field, writing it empty, and writing an empty string are three different things:

```yaml
# secret not written: default behaviour is used
secret:          # null value
secret: ""       # empty string
```

- Not written: the field takes the default value stated in the documentation; most switches are off by default and most numbers have a default.
- Written empty (nothing after the colon): the value read is null. A few fields treat null as "not set", e.g. when `mesh.tailscale:` is empty the machine does not join the tailnet; but do not rely on this — if you do not want to set a field, delete the whole line.
- Empty string `""`: a definite empty string. For example, `secret: ""` means no dashboard secret is set, which comes from a different source than not writing `secret` at all (see [General settings](../config/general.md)).

An empty list is written `[]` and an empty mapping `{}`, which also differ from not writing the field: for example, `rules: []` is an explicitly empty rule table.

## Anchors, aliases, and the merge key

When the same set of parameters repeats across several nodes, define it once with an anchor `&name`, reference it with an alias `*name`, and use the merge key `<<` to expand one mapping into another:

```yaml
base: &base
  type: ss
  cipher: aes-128-gcm
  udp: true

proxies:
  - name: Node 1
    <<: *base
    server: a.example.com
    port: 8388
    password: <password>
  - name: Node 2
    <<: *base
    server: b.example.com
    port: 8388
    password: <password>
    udp: false        # an explicitly written key overrides the merged key of the same name
```

Key points:

- An anchor must be defined before it is referenced, and anchor names are valid only within this file.
- After the merge key is expanded, keys written explicitly in the current mapping take precedence; to merge several mappings write `<<: [*a, *b]`, with earlier ones taking precedence.
- An alias references the same content: change the anchor in one place and every reference changes with it.
- `base` in the example above is not a Concord configuration field. Custom top-level keys are ignored and produce a warning in the validation output — this is the expected cost of using anchors, and a warning about `base` can safely be disregarded. Hanging the anchor under a real field (such as a sub-mapping of the first node) also avoids this warning, but usually reads worse.

Anchors suit bulk reuse of nodes that share a protocol and parameters and differ only in server; subscription nodes are loaded by [proxy-providers](../config/proxy-providers/index.md) and do not need anchors.

## Validation and warnings {#validation}

After editing a configuration, validate it before starting:

```sh
concord -t -c config.yaml
```

It only loads the configuration without running it, and outputs JSON. When it can be loaded, it outputs the list of warnings:

```json
{"warnings": [{"level": "warning", "code": "...", "path": "...", "message": "..."}]}
```

- `level` is `warning`: the item changes behaviour, for example an unknown field is ignored, a field value is rewritten, or a node that cannot be built is set aside. Read each one before starting.
- `level` is `info`: other notices that do not change behaviour.
- An entry about a configuration key carries a `key` field naming that key (an entry about a DNS upstream also carries its index); an entry about a node or an inbound carries `subject` (`{"kind": ..., "name": ...}`), and `message` starts with that name.
- When it cannot be loaded, it outputs `{"error": "..."}` and exits with status code 1; the error message points to the problem.
- `--android` validates the way the Android build loads it, for use when preparing a configuration for an embedding application.
- When MITM is enabled, unreadable MITM lines are skipped and reported as `mitm_line` warnings (with line numbers); scripts and module files are only checked when that section is applied.

!!! tip "A habit for editing configurations"
    Run `-t` after every edit: first deal with `error` (cannot be loaded), then confirm each `warning` (behaviour changed); `info` can be skimmed. Start or reload only when the warnings are cleared, or only expected ones remain, such as the custom anchor key.

## Common syntax errors

| Error | Symptom | Fix |
|---|---|---|
| Indenting with tab characters | Parse error pointing at that line | Set the editor to "replace Tab with spaces" and use two spaces throughout the file |
| Missing space after the colon, `mode:rule` | The whole line is treated as a string, the field is effectively not written, and validation reports it unknown or missing | Add a space after the colon |
| Writing the same key twice at the same level | The later value overwrites the earlier one, or a parse error, and it is hard to notice | Merge into one place; for list fields, put the items in a single list |
| Referencing an undefined anchor `*base` | Parse error | Write the anchor definition before the reference, and check the spelling |
| Wildcard domain without quotes, `*.example.com` | `*` is treated as an alias reference, parse error | Write `'*.example.com'` |
| Password containing `: ` or ` #` without quotes | The password is truncated or split into a key–value pair, and authentication fails | Always put passwords in single quotes |
| Inconsistent list item indentation | Items are read at the previous level, or a parse error | Align `-` with items at the same level, and the subsequent keys of a mapping with its first key |
| Boolean written as `yes` / `on` | May be read as a string, and the switch does not take effect | Write booleans only as `true` / `false` |

Syntax-level errors are reported as `error` at the `-t` stage with their location; field spelling errors mostly appear as `warning` (unknown fields are ignored). Only when both kinds have been checked is the configuration written correctly.
