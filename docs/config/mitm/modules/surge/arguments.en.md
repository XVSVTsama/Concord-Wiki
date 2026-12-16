# <span class="concord-new-title">Arguments</span> <span class="concord-new-badge">✦ New in Concord</span> {#arguments}

`#!arguments` declares arguments; lines refer to an argument as `{{{name}}}`.

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The form is `#!arguments=host:api.example.com,on:true`, comma-separated.

### <span class="concord-new-title">Declarations on multiple lines</span>

```text
#!arguments=host:api.example.com
#!arguments=on:true
```

Arguments declared on multiple `#!arguments` lines take effect together.

### <span class="concord-new-title">Position of a referring line</span>

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
#!arguments=host:api.example.com
```

A referring line may precede its declaration.

### <span class="concord-new-title">Values in the configuration's `arguments`</span>

A value given in the configuration's `arguments` takes precedence over the default.

See [Modules](../index.md#arguments).

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

### <span class="concord-new-title">Text with an empty default</span>

The declaration item is only the argument name; the argument is text and its default content is the empty string.

### <span class="concord-new-title">`host` not given</span>

```text
hostname = %APPEND%
```

When the configuration's `arguments` does not give `host`, the final content of `{{{host}}}` is the empty string.

The `hostname` line above ends as `hostname = %APPEND%`.

### <span class="concord-new-title">`host` given</span>

When the configuration's `arguments` gives `host`, the final content is the given value.

### <span class="concord-new-title">Spaces around the name</span>

Spaces around the name are not part of the name.

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The declaration item is a text argument.

### <span class="concord-new-title">Default content</span>

```text
#!arguments=url:https://api.example.com
```

The default content is what follows the first colon; later colons belong to the default.

The default above is the whole URL.

### <span class="concord-new-title">Spaces around the default</span>

Spaces around the default are not part of it.

### <span class="concord-new-title">Not given and given</span>

When the configuration's `arguments` does not give the argument, a reference holds the default content.

When it does, the reference holds the given value, which does not change the argument's text type.

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

### <span class="concord-new-title">Switch argument</span>

```text
#!arguments=on:true
#!arguments=on:false
```

When the default content is exactly `true` or `false`, the argument is a switch argument and that value is its default content.

### <span class="concord-new-title">Values in the configuration's `arguments`</span>

A value given in the configuration's `arguments` is likewise filled into references as text.

### <span class="concord-new-title">Other default content</span>

With any other default content, the argument is a text argument.

See [`#!arguments=host:api.example.com`](#name-default).

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

### <span class="concord-new-title">Double quotes</span>

```text
#!arguments=note:"a, b"
```

When the default content is in double quotes, commas inside it do not separate declaration items.

The final content has no outer quotes: the default of `note` above is `a, b`.

### <span class="concord-new-title">Single quotes</span>

```text
#!arguments=label:'a b'
```

A default in single quotes likewise loses its outer quotes.

Commas inside it still separate declaration items.

### <span class="concord-new-title">`true` and `false` in quotes</span>

```text
#!arguments=on:"true"
```

A quoted default of exactly `true` or `false` makes the argument a switch argument.

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

### <span class="concord-new-title">When replacement happens</span>

In a line of any section, `{{{name}}}` is replaced by the argument's final content before the line is read in its section's syntax.

### <span class="concord-new-title">Final content</span>

The final content is the value given in the configuration's `arguments`.

When none is given, the final content is the declared default content.

### <span class="concord-new-title">Name matching</span>

Names match as written; a different case is a different name.

### <span class="concord-new-title">Undeclared placeholder</span>

```text
{{{name}}}
```

An undeclared placeholder remains `{{{name}}}` verbatim.

### <span class="concord-new-title">Repeated declaration</span>

When an argument is declared more than once, references take the first declaration's default content.

### <span class="concord-new-title">References in many places</span>

One argument may be referenced on many lines and in many sections, with the same final content everywhere.
