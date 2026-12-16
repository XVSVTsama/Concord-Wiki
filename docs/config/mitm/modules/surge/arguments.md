# <span class="concord-new-title">参数声明</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

多行 `#!arguments` 声明的参数合在一起生效，引用行可位于声明之前，配置 `arguments` 中给出的值优先于缺省值（见[模块总览](../index.md#arguments)）。

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

只有参数名的声明项为文本参数、缺省内容为空串（参数名两侧的空格不计入名称）；配置 `arguments` 未给出时 `{{{host}}}` 的最终内容为空串，给出时为给出的值。

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
#!arguments=url:https://api.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

文本参数，缺省内容为第一个冒号之后的部分（其后的冒号属于缺省内容，两侧的空格不计入内容）；配置 `arguments` 未给出时引用处为缺省内容，给出时为给出的值且不改变文本类型。

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

缺省内容恰为 `true` 或 `false` 时为开关参数、缺省内容即该值，配置 `arguments` 给出的值同样以文本形式填入引用处；缺省内容为其他文本时为文本参数（见 [`#!arguments=host:api.example.com`](#name-default)）。

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
#!arguments=on:"true"
```

双引号括起的缺省内容中逗号不分隔声明项，单引号括起时逗号仍分隔声明项，两者的最终内容均不含外层引号；引号内的缺省内容恰为 `true` 或 `false` 时为开关参数。

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

各段的行中，`{{{名}}}` 在该行按所在段语法读取之前替换为参数的最终内容（配置 `arguments` 给出的值，未给出时为声明的缺省内容）；名称按原文对应、大小写不同为不同的名称，未声明的占位符最终仍为原文，同名参数重复声明时取先声明一项的缺省内容，同一参数多处引用的最终内容相同。
