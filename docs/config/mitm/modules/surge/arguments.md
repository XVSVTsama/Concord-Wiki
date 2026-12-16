# <span class="concord-new-title">参数声明</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

`#!arguments` 声明参数；各行以 `{{{名}}}` 引用参数。

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

写法是 `#!arguments=host:api.example.com,on:true`，逗号分隔。

### <span class="concord-new-title">多行声明</span>

```text
#!arguments=host:api.example.com
#!arguments=on:true
```

多行 `#!arguments` 声明的参数合在一起生效。

### <span class="concord-new-title">引用行的位置</span>

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
#!arguments=host:api.example.com
```

引用行可位于声明之前。

### <span class="concord-new-title">配置 `arguments` 的值</span>

配置 `arguments` 中给出的值优先于缺省值。

见[模块总览](../index.md#arguments)。

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

### <span class="concord-new-title">文本与空缺省</span>

声明项只有参数名，类型为文本，缺省内容为空串。

### <span class="concord-new-title">未给出 `host`</span>

```text
hostname = %APPEND%
```

配置 `arguments` 未给出 `host` 时，`{{{host}}}` 的最终内容为空串。

上例的 `hostname` 行最终为 `hostname = %APPEND%`。

### <span class="concord-new-title">给出 `host`</span>

配置 `arguments` 给出 `host` 时，最终内容为给出的值。

### <span class="concord-new-title">名称两侧的空格</span>

参数名两侧的空格不计入名称。

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

声明项为文本参数。

### <span class="concord-new-title">缺省内容</span>

```text
#!arguments=url:https://api.example.com
```

缺省内容为第一个冒号之后的部分，其后的冒号属于缺省内容。

上例的缺省内容为完整的 URL。

### <span class="concord-new-title">缺省内容两侧的空格</span>

缺省内容两侧的空格不计入内容。

### <span class="concord-new-title">未给出与给出</span>

配置 `arguments` 未给出该参数时，引用处为缺省内容。

给出时引用处为给出的值，给出的值不改变参数的文本类型。

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

### <span class="concord-new-title">开关参数</span>

```text
#!arguments=on:true
#!arguments=on:false
```

缺省内容恰为 `true` 或 `false` 时，参数为开关参数，缺省内容即该值。

### <span class="concord-new-title">配置 `arguments` 的值</span>

配置 `arguments` 给出的值同样以文本形式填入引用处。

### <span class="concord-new-title">其他缺省内容</span>

缺省内容为其他文本时，参数为文本参数。

见 [`#!arguments=host:api.example.com`](#name-default)。

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

### <span class="concord-new-title">双引号</span>

```text
#!arguments=note:"a, b"
```

缺省内容以双引号括起时，内容中的逗号不分隔声明项。

最终内容不含外层引号，上例 `note` 的缺省内容为 `a, b`。

### <span class="concord-new-title">单引号</span>

```text
#!arguments=label:'a b'
```

单引号括起的缺省内容同样去掉外层引号。

其中的逗号仍分隔声明项。

### <span class="concord-new-title">引号内的 `true` 与 `false`</span>

```text
#!arguments=on:"true"
```

引号内的缺省内容恰为 `true` 或 `false` 时，参数为开关参数。

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

### <span class="concord-new-title">替换时机</span>

各段的行中，`{{{名}}}` 在该行按所在段语法读取之前替换为参数的最终内容。

### <span class="concord-new-title">最终内容</span>

最终内容为配置 `arguments` 中给出的值。

未给出时，最终内容为声明的缺省内容。

### <span class="concord-new-title">名称对应</span>

名称按原文对应，大小写不同为不同的名称。

### <span class="concord-new-title">未声明的占位符</span>

```text
{{{名}}}
```

未声明的占位符最终仍为 `{{{名}}}` 原文。

### <span class="concord-new-title">重复声明</span>

同名参数重复声明时，引用处取先声明一项的缺省内容。

### <span class="concord-new-title">多处引用</span>

同一参数可在多行、多个段中引用，各处最终内容相同。
