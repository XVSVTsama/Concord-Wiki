# <span class="concord-new-title">Arguments (`#!arguments`)</span> <span class="concord-new-badge">✦ New in Concord</span> {#arguments}

`#!arguments` declares arguments; lines refer to an argument as
`{{{name}}}`.

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The form is `#!arguments=name:default,…`, comma-separated,
with these declaration items:

| Form | Notes |
|---|---|
| `name` | The default content is the empty string |
| `name:default` | Text argument; the default content is what follows the first colon |
| `name:true`, `name:false` | Switch argument |
| `name:"a, b"` | The default may contain commas; the final content has no outer quotes |

Arguments declared on multiple `#!arguments` lines take effect
together, and a referring line may precede its declaration.
A value given in the configuration's `arguments` takes
precedence over the default; see
[Modules](../index.md#arguments).

## <span class="concord-new-title">`name`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

The declaration item is only the argument name; the argument
is text and its default content is the empty string. When the
configuration's `arguments` does not give `host`, the final
content of `{{{host}}}` is the empty string and the `hostname`
line above ends as `hostname = %APPEND%`; when it does, the
content is the given value. Spaces around the name are not
part of the name.

## <span class="concord-new-title">`name:default`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The declaration item is a text argument. The default content
is what follows the first colon; later colons belong to the
default, so the default of `url:https://api.example.com` is
the whole URL. Spaces around the default are not part of it.
When the configuration's `arguments` does not give the
argument, a reference holds the default content; when it
does, the reference holds the given value, which does not
change the argument's text type.

## <span class="concord-new-title">`name:true`, `name:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

When the default content is exactly `true` or `false`, the
argument is a switch argument and that value is its default
content. A value given in the configuration's `arguments`
is likewise filled into references as text. With any other
default content, the argument is a text argument; see
[`name:default`](#name-default).

## <span class="concord-new-title">`name:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

When the default content is in double quotes, commas inside
it do not separate declaration items, and the final content
has no outer quotes: the default of `note` above is `a, b`.
A default in single quotes likewise loses its outer quotes,
but commas inside it still separate declaration items. A
quoted default of exactly `true` or `false` makes the
argument a switch argument.

## <span class="concord-new-title">`{{{name}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

In a line of any section, `{{{name}}}` is replaced by the
argument's final content before the line is read in its
section's syntax: the value given in the configuration's
`arguments`, or the declared default content when none is
given. Names match as written; a different case is a
different name. An undeclared placeholder remains
`{{{name}}}` verbatim. When an argument is declared more
than once, references take the first declaration's default
content. One argument may be referenced on many lines and
in many sections, with the same final content everywhere.
