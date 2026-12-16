# <span class="concord-new-title">Arguments</span> <span class="concord-new-badge">✦ New in Concord</span> {#argument}

One line declares one argument; argument values can be changed in the
module settings:

```text
name = control[,values…][,type=string|number|boolean][,tag=<label>][,desc=<description>]
```

The argument name is left of `=`; the first item on the right is the
control, followed by values and named items, separated by commas.
A double-quoted value may contain commas; the quotes are not part of
the value.

## <span class="concord-new-field">Controls</span>

### <span class="concord-new-title">input</span> {#input}

```text
host = input,api.example.com,tag=API host
```

`input` is a text input control. The value is any text and the first
value is the default; with no value the default is empty and the
argument has no value until one is filled in. Without `type` the
argument value is a string; with `type=number` it is a number.
Values sit between the control and the named items, and a
double-quoted value may contain commas.

### <span class="concord-new-title">select</span> {#select}

```text
level = select,1,2,3,type=number,tag=Level
```

`select` is a single-choice control; each value after the control is
an option, at least one. The first option is the default and the
argument value is the chosen option. Without `type` the options are
strings; with `type=number` every option is a number and so is the
argument value.

### <span class="concord-new-title">switch</span> {#switch}

```text
enabled = switch,true,tag=Enable
```

`switch` is a toggle control whose values are only `true` and
`false`. The first value is the default; with no value the default
is `false`. The argument value is boolean, pairing with
`type=boolean`, and is boolean without `type` as well.

## <span class="concord-new-field">Named items</span>

Named items follow the values.

### <span class="concord-new-title">type</span> {#type}

```text
price = input,9.99,type=number
```

`type` declares the type of the argument value: `string`, `number`,
or `boolean`; the name and value are case-insensitive. `string` and
`number` pair with `input` and `select`, `boolean` with `switch`.
Omitted, it follows the control: `string` for `input` and `select`,
`boolean` for `switch`. With `type=number` the declared values are
numbers and the argument value enters new-style lines and script
argument objects as a number; at a text substitution site it is the
value's text.

### <span class="concord-new-title">tag</span> {#tag}

```text
host = input,api.example.com,tag=API host
```

`tag` is the label shown in the settings UI; the value is text and
there is no label when it is omitted. The `tag` value may contain
commas: comma segments after it that carry no named-item name belong
to the `tag` text, up to the next named item. The argument's values
therefore come before `tag`. `tag` decides only the displayed text
and does not change the argument value.

### <span class="concord-new-title">desc</span> {#desc}

```text
enabled = switch,true,tag=Enable,desc=Example description
```

`desc` is the description shown in the settings UI; the value is
text and there is no description when it is omitted. As with `tag`,
the `desc` value may contain commas, and comma segments after it
that carry no named-item name belong to the `desc` text. `desc`
decides only the displayed text and does not change the argument
value; its order relative to `tag` is free, each starting with its
named-item name.

## <span class="concord-new-field">Using argument values</span>

### <span class="concord-new-title">{host}</span> {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

In legacy lines and Surge section lines, `{name}` stands for the
argument's text value, numeric and boolean arguments in their text form
as well; the substitution happens before the line is read in its own
syntax, and the result is part of the line's text.

### <span class="concord-new-title">${host}</span> {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

In legacy lines and Surge section lines, `${name}` is the argument's
text value, substituted before the line is read in its own syntax. In
new-style lines, `${name}` in a condition is the value of the declared
type (`switch` is boolean, `type=number` is a number, the rest are
strings) and `${name}` in a double-quoted string is that value's text;
backtick strings are not substituted.

### <span class="concord-new-title">{{{host}}}</span> {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{name}}}` is as in Surge, used in legacy lines and Surge section
lines, standing for the argument's text value.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

A new-style script's argument written `{${name}, ${name}}` forms an
argument object: keys are argument names and values keep their declared
types; see [new-style scripts](script.md#script-new).

### <span class="concord-new-title">argument=[{host},{enabled}]</span> {#argument-list}

```text
argument=[{host},{enabled}]
```

A legacy script line's `argument=[{name},{name}]` forms an argument
object: arguments correspond by name, types preserved.

### <span class="concord-new-title">argument={host,enabled}</span> {#argument-set}

```text
argument={host,enabled}
```

A legacy script line's `argument={name,name}` forms an argument object:
arguments correspond by name, types preserved.

When an `input`/`select` has no default and no filled-in value, the
argument has no value; in a script argument object it is `null`. The
effective value of a valueless argument in the `enable` and `timeout`
options is stated for the corresponding option under [new-style
scripts](script.md#script-new).
