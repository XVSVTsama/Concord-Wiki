# <span class="concord-new-title">[Argument]</span> <span class="concord-new-badge">✦ New in Concord</span> {#argument}

One line declares one argument; argument values can be changed in the
module settings:

```text
name = control[,values…][,type=string|number|boolean][,tag=<label>][,desc=<description>]
```

## Controls

| Control | Values | Default |
|---|---|---|
| `input` | Any text, or none | First value; empty if none |
| `select` | At least one option | First option |
| `switch` | Only `true` / `false` | First value; `false` if none |

## Named items

Named items follow the values:

| Name | Values | Default | Meaning |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | By control | Declares the argument's type |
| `tag` | Text, may contain commas | None | Label shown in the settings UI |
| `desc` | Text, may contain commas | None | Description shown in the settings UI |

`type=number` and `type=string` pair with `input`/`select`, and a
`type=number` value is numeric; `type=boolean` pairs with `switch`.
A `tag` or `desc` value may contain commas.

```text
host = input,api.example.com,tag=API host
level = select,1,2,3,type=number,tag=Level
enabled = switch,true,tag=Enable,desc=Example description
```

## Using argument values

| Form | Where | Meaning |
|---|---|---|
| `{name}`, `${name}` | Legacy lines, Surge section lines | This form corresponds to the argument's text value |
| `{{{name}}}` | Same | As in Surge |
| `${name}` in a condition or double-quoted string | New-style lines | The value has the declared type: `switch` is boolean, `type=number` is a number, the rest are strings |
| `{${name}, ${name}}` | A new-style script's argument | Several arguments correspond by name, types preserved; [new-style scripts](script.md#script-new) |
| `argument=[{name},{name}]`, `argument={name,name}` | Legacy script lines | Arguments correspond by name, types preserved |

When an `input`/`select` has no default and no filled-in value, the
argument has no value; in a script argument object it is `null`. The
effective value of a valueless argument in the `enable` and `timeout`
options is stated for the corresponding option under
[new-style scripts](script.md#script-new).
