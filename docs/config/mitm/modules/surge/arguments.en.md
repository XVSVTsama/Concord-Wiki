# Arguments {#arguments}

In Concord modules, `#!arguments` defines parameters that can be substituted at load time; any section body can reference their values through `{{{name}}}` placeholders.

```text
#!arguments=host:api.example.com,on:true
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = {{{host}}}
```

## Declaration format {#declaration}

```text
#!arguments=name
#!arguments=name:default value
#!arguments=first:one,second:"two, two"
```

When an entry gives only a name, its default value is the empty string; when a colon follows the name, the text to the right of the colon is the default. A default containing a comma is wrapped in double quotes; the outer quotes are removed when the value is substituted into the body. Whitespace at both ends of the name and default is trimmed.

Parameters whose default is exactly `true` or `false` are declared as switches; the rest are treated as text parameters. Parameter values given in the module configuration take precedence over defaults and are always substituted as text.

## Reference parameters {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = {{{host}}}
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The name inside a placeholder must match its declaration exactly and is case-sensitive. A placeholder with no matching declaration is left as written; when the same name appears in multiple places, all occurrences are replaced with the same final value. If a name is declared multiple times, the default from the first declaration applies.