# <span class="concord-new-title">`#!arguments`</span> <span class="concord-new-badge">✦ New in Concord</span> {#arguments}

`#!arguments` declares arguments; lines refer to an argument as
`{{{name}}}`.

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The form is `#!arguments=name:default,…`, comma-separated:

| Form | Notes |
|---|---|
| `name` | The default content is the empty string |
| `name:default` | Text argument; the default content is what follows the first colon |
| `name:true`, `name:false` | Switch argument |
| `name:"a, b"` | The default may contain commas; the final content has no outer quotes |

The final content of `{{{name}}}` in each line is the value given in
the configuration's `arguments`, or the default when none is given.
An undeclared placeholder remains `{{{name}}}` verbatim in the final
line. A referring line may precede its declaration, and the
arguments declared on multiple `#!arguments` lines take effect
together.
