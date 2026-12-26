# Arguments {#argument}

The `[Argument]` section declares the plugin's input items line by line; users can enter or select values in the module settings, and configuration lines reference these arguments with placeholders. The basic declaration form is:

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

## input {#input}

```text
host = input,api.example.com,tag=接口域名
host = input
price = input,9.99,type=number
host = input,"a,b"
```

`input` accepts arbitrary text. The first value after the control name is the default; when no default is written and the user also does not fill one in, the argument has no value (it cannot be obtained in contexts requiring a typed value, and is `null` in the script argument object). When `type` is not specified it is a string, and when `type=number` is specified it is a number.

## select {#select}

```text
level = select,1,2,3,type=number,tag=等级
```

`select` must list at least one option; the first in the list is the default, and the argument's value is the selected option. When `type` is not declared, options and values are strings; when `type=number` is declared, all options must be numbers and the value is also a number.

## switch {#switch}

```text
enabled = switch,true,tag=启用
enabled = switch
enabled = switch,true,type=boolean
```

`switch` accepts only the two candidate values `true` and `false`, compared in lowercase. When candidate values are given, the first is the default, and when none are given the default is `false`. This control pairs with `type=boolean` (it is also treated as boolean when `type` is omitted), and the resulting argument value is a boolean.

## type {#type}

```text
host = input,api.example.com,type=string
level = select,1,2,3,type=number
enabled = switch,true,type=boolean
```

The `type` key and its value are case-insensitive, and available values are `string`, `number`, and `boolean`. `string` and `number` are used for `input` and `select`, and `boolean` for `switch`; when omitted, the control decides: `input` and `select` are strings, and `switch` is boolean. `type=number` requires all declared values to be parseable as numbers.

Number-typed arguments appear as numbers in new-style conditions, JSON actions, and script argument objects; in legacy lines and template text substitution, the value's textual form is still filled in.

## tag {#tag}

```text
host = input,api.example.com,tag=接口域名
host = input,api.example.com,tag=接口,域名
```

`tag` is the label displayed in the settings interface and takes a text value; when omitted there is no label. Label text may contain commas—unnamed comma-separated segments appearing after `tag=` are merged into the label.

## desc {#desc}

```text
enabled = switch,true,tag=启用,desc=示例说明
enabled = switch,true,desc=示例说明,tag=启用
enabled = switch,true,desc=示例,说明
```

`desc` is the description text displayed in the settings interface, and when omitted there is no description; its order relative to `tag` is unrestricted, and comma-separated segments in its value are likewise merged into the description.

## {host} {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

In files read with Loon syntax, `{name}` in legacy lines (including lines such as `[Rule]` that follow Surge section syntax) is replaced with the argument's text value before the line is parsed, and number and boolean arguments are filled in using their textual form as well. New-style Rewrite and Script lines do not go through this preprocessing.

## ${host} {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

In legacy lines, `${name}` is like `{name}` and is replaced with the argument text before the line is read. In new-style lines, `${name}` in a condition uses a value of the declared type: boolean for `switch`, number for `type=number`, and string otherwise; `${name}` in a double-quoted string is filled with the textual form of the value, while a backtick string is kept literally and not substituted.

## {{{host}}} {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{name}}}` is a Surge-style argument reference used for lines that do not use the new syntax; before the line is parsed it is replaced with the argument's text value, and number and boolean arguments are likewise converted to text.

## {${host}, ${enabled}} {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

This object form passes the listed arguments to the script by name and keeps their declared types; see [new-style scripts](script.md#script-new) for their specific uses. When an `input` has no declared default and the user does not fill it in, the argument has no value and is recorded as `null` in the object; a `select` has at least one option and uses the first when not filled in. See the corresponding option descriptions in [new-style scripts](script.md#script-new) for how `enable` and `timeout` handle valueless arguments.

## argument=[{host},{enabled}] {#argument-list}

```text
argument=[{host},{enabled}]
```

The legacy script form `[{host},{enabled}]` maps the names listed in the braces to declared arguments by name and keeps the value types; arguments without a value are `null`.

## argument={host,enabled} {#argument-set}

```text
argument={host,enabled}
```

`{host,enabled}` has the same effect as the array form above, likewise mapping by name and preserving argument types.
