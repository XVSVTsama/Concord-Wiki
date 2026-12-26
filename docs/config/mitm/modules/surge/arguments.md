# 参数声明 {#arguments}

在 Concord 模块里，`#!arguments` 用来定义可在加载时替换的参数；各段正文均可通过 `{{{name}}}` 占位符引用其值。

```text
#!arguments=host:api.example.com,on:true
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = {{{host}}}
```

## 声明格式 {#declaration}

```text
#!arguments=name
#!arguments=name:default value
#!arguments=first:one,second:"two, two"
```

条目若只写名称，默认值就是空字符串；名称后跟冒号时，冒号右边的文字即默认值。默认值含逗号时以双引号包裹；替换到正文时外层引号会被去掉。名称与默认值两端的空白都会被裁掉。

默认值恰好为 `true` 或 `false` 的参数按开关声明，其余按文本参数处理。模块配置中给出的参数值优先于默认值，替换时一律按文本处理。

## 引用参数 {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = {{{host}}}
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

占位符里的名称必须与声明时完全一致，且区分大小写。找不到对应声明时，占位符原样保留；同一名称在多个位置出现时，都替换成同一个最终值。若一个名称被声明多次，以第一次声明的默认值为准。
