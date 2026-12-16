# <span class="concord-new-title">Arguments</span> <span class="concord-new-badge">✦ New in Concord</span> {#argument}

Argument values can be changed in the module settings:

```text
name = control[,values…][,type=string|number|boolean][,tag=<label>][,desc=<description>]
```

## <span class="concord-new-field">Controls</span>

### <span class="concord-new-title">input</span> {#input}

```text
host = input,api.example.com,tag=API host
host = input
price = input,9.99,type=number
host = input,"a,b"
```

The value is arbitrary text and the first value is the default; with no value the default is empty and the argument has no value until filled in. Without a declared `type` the argument value is a string, and with `type=number` it is a number.

### <span class="concord-new-title">select</span> {#select}

```text
level = select,1,2,3,type=number,tag=Level
```

At least one option; the first option is the default and the argument value is the selected option. Without a declared `type` the options are strings, and with `type=number` every option is a number and the argument value is a number.

### <span class="concord-new-title">switch</span> {#switch}

```text
enabled = switch,true,tag=Enable
enabled = switch
enabled = switch,true,type=boolean
```

The value is only `true` or `false`, the first value is the default, and with no value the default is `false`; the argument value is a boolean, paired with `type=boolean`, and also a boolean without a declared `type`.

## <span class="concord-new-field">Named items</span>

### <span class="concord-new-title">type</span> {#type}

```text
host = input,api.example.com,type=string
level = select,1,2,3,type=number
enabled = switch,true,type=boolean
```

The name and value are case-insensitive, taking `string`, `number`, or `boolean`; `string` and `number` pair with `input` and `select`, `boolean` pairs with `switch`, and omitted it follows the control, `string` for `input` and `select` and `boolean` for `switch`. With `type=number` the declared values are all numbers, and the argument value enters new-style lines and the script argument object as a number, while text substitution still uses its text.

### <span class="concord-new-title">tag</span> {#tag}

```text
host = input,api.example.com,tag=API host
host = input,api.example.com,tag=API,host
```

`tag` is the label shown in the settings interface, its value is text, and omitted there is no label.

### <span class="concord-new-title">desc</span> {#desc}

```text
enabled = switch,true,tag=Enable,desc=Example description
enabled = switch,true,desc=Example description,tag=Enable
enabled = switch,true,desc=Example,description
```

`desc` is the description shown in the settings interface, its value is text, omitted there is no description, and its order relative to `tag` is unrestricted.

## <span class="concord-new-field">Using argument values</span>

### <span class="concord-new-title">{host}</span> {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

In legacy lines and lines in Surge sections, `{name}` stands for the argument's text value, number and boolean arguments likewise in their text form; the substitution completes before the whole line is read by its syntax.

### <span class="concord-new-title">${host}</span> {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

In legacy lines and lines in Surge sections, `${name}` is the argument's text value and the substitution completes before the whole line is read by its syntax; in a new-style line, `${name}` in the condition is a value of the declared type (boolean for `switch`, number for `type=number`, string otherwise), `${name}` in a double-quoted string is the text of that value, and no substitution happens in a backtick string.

### <span class="concord-new-title">{{{host}}}</span> {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{name}}}` is as in Surge, used in legacy lines and lines in Surge sections, standing for the argument's text value.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

The keys are argument names and the values keep the declared type, see [new-style scripts](script.md#script-new); an `input`/`select` with no default and no filled value has no value and is recorded as `null` in the script argument object, and the effective value of a valueless argument in the `enable` and `timeout` options is in the corresponding options of [new-style scripts](script.md#script-new).

### <span class="concord-new-title">argument=[{host},{enabled}]</span> {#argument-list}

```text
argument=[{host},{enabled}]
```

Arguments correspond by name and keep their type.

### <span class="concord-new-title">argument={host,enabled}</span> {#argument-set}

```text
argument={host,enabled}
```

Arguments correspond by name and keep their type.
