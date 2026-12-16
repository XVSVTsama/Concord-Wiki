# <span class="concord-new-title">`#!arguments`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

`#!arguments` 声明参数；各行以 `{{{名}}}` 引用参数。

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

写法是 `#!arguments=名:缺省值,…`，逗号分隔：

| 写法 | 说明 |
|---|---|
| `名` | 缺省内容为空串 |
| `名:缺省值` | 文本参数；缺省内容为第一个冒号之后的部分 |
| `名:true`、`名:false` | 开关参数 |
| `名:"a, b"` | 缺省内容可含逗号，最终内容不含外层引号 |

各行中 `{{{名}}}` 的最终内容为配置 `arguments` 中给出的值；
未给出时为缺省值。未声明的占位符最终仍为 `{{{名}}}` 原文。
引用行可位于声明之前；多行 `#!arguments` 声明的参数合在一起生效。
