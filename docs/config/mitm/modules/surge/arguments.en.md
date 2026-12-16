# <span class="concord-new-title">Arguments</span> <span class="concord-new-badge">✦ New in Concord</span> {#arguments}

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Parameters declared on multiple `#!arguments` lines take effect together, a reference line may precede the declaration, and a value given in the configuration `arguments` takes precedence over the default (see [Modules](../index.md#arguments)).

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

A declaration item with only a name is a text parameter with an empty default (spaces around the name are not part of it); when the configuration `arguments` does not give it, the final content of `{{{host}}}` is the empty string, and when given, it is the given value.

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
#!arguments=url:https://api.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

A text parameter whose default is the part after the first colon (later colons belong to the default, spaces around it are not part of it); when the configuration `arguments` does not give it, the reference is the default, and when given, it is the given value without changing the text type.

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

When the default is exactly `true` or `false` it is a switch parameter and the default is that value, and a value given in the configuration `arguments` is likewise filled into the reference as text; any other default makes it a text parameter (see [`#!arguments=host:api.example.com`](#name-default)).

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
#!arguments=on:"true"
```

In a double-quoted default a comma does not separate declaration items, in a single-quoted default it still does, and in both cases the final content excludes the outer quotes; a quoted default of exactly `true` or `false` makes it a switch parameter.

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

In lines of every section, `{{{name}}}` is replaced with the parameter's final content (the value given in the configuration `arguments`, or the declared default when not given) before the line is read under its section's syntax; names match literally and case-sensitively, an undeclared placeholder stays literal, a repeated declaration of the same name takes the first declaration's default, and every reference to one parameter has the same final content.
