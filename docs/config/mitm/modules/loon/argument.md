# 参数 {#argument}

`[Argument]` 段逐行声明插件的输入项，用户可在模块设置中填写或选择取值，配置行则用占位符引用这些参数。声明的基本形式为：

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

## input {#input}

```text
host = input,api.example.com,tag=接口域名
host = input
price = input,9.99,type=number
host = input,"a,b"
```

`input` 接受任意文本。控件名后的第一个值作为缺省值；没有写缺省值且用户也未填写时，该参数没有值（在需要类型值的语境中取不到值，脚本参数对象里为 `null`）。未指定 `type` 时取字符串，指定 `type=number` 时取数字。

## select {#select}

```text
level = select,1,2,3,type=number,tag=等级
```

`select` 至少要列出一个选项，列表中的第一个是缺省值，参数的值就是被选中的选项。没有声明 `type` 时选项和取值都是字符串；声明 `type=number` 时所有选项都必须是数字，取值也为数字。

## switch {#switch}

```text
enabled = switch,true,tag=启用
enabled = switch
enabled = switch,true,type=boolean
```

`switch` 只接受 `true` 与 `false` 两个候选值，且按小写比对。给出候选值时第一个作为缺省，未给出时缺省为 `false`。该控件与 `type=boolean` 搭配（省略 `type` 时也按布尔处理），取出的参数值是布尔值。

## type {#type}

```text
host = input,api.example.com,type=string
level = select,1,2,3,type=number
enabled = switch,true,type=boolean
```

`type` 键及其取值不区分大小写，可用值为 `string`、`number`、`boolean`。`string` 和 `number` 用于 `input`、`select`，`boolean` 用于 `switch`；省略时按控件决定：`input`、`select` 为字符串，`switch` 为布尔。`type=number` 要求声明中的值都能解析为数字。

数字类型的参数在新式条件、JSON 动作和脚本参数对象中以数字出现；在旧式行与模板文本替换中仍然填入该值的文本写法。

## tag {#tag}

```text
host = input,api.example.com,tag=接口域名
host = input,api.example.com,tag=接口,域名
```

`tag` 是设置界面显示的标签，取文本值；省略时没有标签。标签文本中可以包含逗号——`tag=` 后面继续出现的未命名逗号片段会并入标签。

## desc {#desc}

```text
enabled = switch,true,tag=启用,desc=示例说明
enabled = switch,true,desc=示例说明,tag=启用
enabled = switch,true,desc=示例,说明
```

`desc` 是设置界面显示的说明文字，省略时没有说明；它与 `tag` 的先后顺序不限，值中的逗号片段同样会并入说明。

## {host} {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

在按 Loon 语法读取的文件里，旧式行（包括 `[Rule]` 这类沿用 Surge 段写法的行）中的 `{名}` 会在整行解析前替换为参数的文本值，数字和布尔参数也按其文本写法填入。新式 Rewrite 与 Script 行不走这套预处理。

## ${host} {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

旧式行中的 `${名}` 与 `{名}` 一样，在整行读取前替换成参数文本。新式行中，条件里的 `${名}` 使用声明类型的值：`switch` 为布尔、`type=number` 为数字、其余为字符串；双引号字符串中的 `${名}` 填入该值的文本形式，反引号字符串按字面保留，不会替换。

## {{{host}}} {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{名}}}` 是 Surge 风格的参数引用，用于不走新式语法的行；解析行之前会替换为参数的文本值，数字和布尔参数也一样转为文本。

## {${host}, ${enabled}} {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

这种对象写法把列出的参数按名传入脚本，值保留声明类型，具体用途见[新式脚本](script.md#script-new)。`input` 未声明缺省且用户未填写时参数没有值，在对象中记为 `null`；`select` 至少有一个选项，未填写时取首项。`enable`、`timeout` 遇到无值参数时的处理见[新式脚本](script.md#script-new)中对应选项的说明。

## argument=[{host},{enabled}] {#argument-list}

```text
argument=[{host},{enabled}]
```

旧式脚本的 `[{host},{enabled}]` 写法把花括号中列出的名称按名对应到已声明参数，取值保留类型；没有值的参数为 `null`。

## argument={host,enabled} {#argument-set}

```text
argument={host,enabled}
```

`{host,enabled}` 与上面的数组写法作用相同，同样按名对应并保留参数类型。
