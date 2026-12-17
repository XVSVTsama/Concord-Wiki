# <span class="concord-new-title">参数声明</span> {#arguments}

Concord 模块可以用 `#!arguments` 声明可替换参数，并在任意段中用 `{{{name}}}` 引用。

```text
#!arguments=host:api.example.com,on:true
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = {{{host}}}
```

## 声明格式
#declaration

```text
#!arguments=name
#!arguments=name:default value
#!arguments=first:one,second:"two, two"
```

只有名称时默认值为空字符串；冒号后的文本是默认值。双引号可以让默认值包含逗号，写入引用时不包含外层引号。名称和默认值两侧的空格会被去除。

当默认值正好是 `true` 或 `false` 时，参数按开关参数声明；其他默认值按文本处理。模块配置传入的参数值会覆盖默认值，并按文本替换。

## 引用参数
#argument-reference

```text
#!arguments=host:api.example.com
[General]
always-real-ip = {{{host}}}
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

占位符按原文名称匹配，名称区分大小写。未声明的占位符保持原文；同名参数的多次引用使用同一个最终值。重复声明时使用第一次声明的默认值。