# <span class="concord-new-title">参数</span> <span class="concord-new-badge">✦ Concord 新增</span> {#argument}

一行声明一个参数，参数值可在模块设置中更改：

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

等号左侧是参数名，右侧第一项是控件，其后是值与命名项，
各项以逗号分隔。双引号括起的值可含逗号，引号不属于值。

## <span class="concord-new-field">控件</span>

### <span class="concord-new-title">input</span> {#input}

```text
host = input,api.example.com,tag=接口域名
```

`input` 是文本输入控件。

#### <span class="concord-new-title">缺省</span>

```text
host = input
```

值是任意文本，首个值是缺省值。不给值时缺省为空，参数在未填值时没有值。

#### <span class="concord-new-title">类型</span>

```text
price = input,9.99,type=number
```

未声明 `type` 时参数值是字符串，`type=number` 时是数字。

#### <span class="concord-new-title">位置</span>

```text
host = input,"a,b"
```

值位于控件与命名项之间，双引号括起的值可含逗号。

### <span class="concord-new-title">select</span> {#select}

```text
level = select,1,2,3,type=number,tag=等级
```

`select` 是单选控件，控件之后的每个值是一个选项， 至少一个。

#### <span class="concord-new-title">缺省</span>

```text
level = select,1,2,3,type=number,tag=等级
```

首个选项是缺省值，参数值是选中的选项。

#### <span class="concord-new-title">类型</span>

```text
level = select,1,2,3,type=number,tag=等级
```

未声明 `type` 时选项是字符串，`type=number` 时每个选项
都是数字，参数值也是数字。

### <span class="concord-new-title">switch</span> {#switch}

```text
enabled = switch,true,tag=启用
```

`switch` 是开关控件，值只取 `true` 与 `false`。

#### <span class="concord-new-title">缺省</span>

```text
enabled = switch
```

首个值是缺省值。不给值时缺省为 `false`。

#### <span class="concord-new-title">类型</span>

```text
enabled = switch,true,type=boolean
```

参数值是布尔值， 与 `type=boolean` 搭配，未声明
`type` 时也是布尔值。

## <span class="concord-new-field">命名项</span>

值之后是命名项。

### <span class="concord-new-title">type</span> {#type}

```text
price = input,9.99,type=number
```

`type` 声明参数值的类型，名称与取值不区分大小写：

- `string`
- `number`
- `boolean`

#### <span class="concord-new-title">搭配</span>

```text
host = input,api.example.com,type=string
level = select,1,2,3,type=number
enabled = switch,true,type=boolean
```

`string` 与 `number` 同 `input`、`select`
搭配，`boolean` 同 `switch` 搭配。

#### <span class="concord-new-title">缺省</span>

```text
host = input,api.example.com
level = select,1,2,3
enabled = switch,true
```

省略时按控件：`input`、`select` 为 `string`，
`switch` 为 `boolean`。

#### <span class="concord-new-title">type=number</span>

```text
price = input,9.99,type=number
```

`type=number` 时声明的值都是数字， 参数值以数字形式进入新式行
与脚本参数对象。文本替换处仍是该值的文本。

### <span class="concord-new-title">tag</span> {#tag}

```text
host = input,api.example.com,tag=接口域名
```

`tag` 是设置界面显示的标签，值是文本，省略时无标签。

#### <span class="concord-new-title">值中的逗号</span>

```text
host = input,api.example.com,tag=接口,域名
```

`tag` 的值可含逗号：其后不带命名项名称的逗号分段都属于 `tag` 的
文本，直到下一个命名项为止。因此参数的值写在 `tag` 之前。

#### <span class="concord-new-title">显示文字</span>

```text
host = input,api.example.com,tag=接口域名
```

`tag` 只决定显示文字，不改变参数值。

### <span class="concord-new-title">desc</span> {#desc}

```text
enabled = switch,true,tag=启用,desc=示例说明
```

`desc` 是设置界面显示的说明，值是文本，省略时无说明。

#### <span class="concord-new-title">值中的逗号</span>

```text
enabled = switch,true,desc=示例,说明
```

与 `tag` 相同，`desc` 的值可含逗号，其后不带命名项名称的逗号分
段都属于 `desc` 的文本。

#### <span class="concord-new-title">显示与顺序</span>

```text
enabled = switch,true,tag=启用,desc=示例说明
enabled = switch,true,desc=示例说明,tag=启用
```

`desc` 只决定显示文字， 不改变参数值。与 `tag` 的先后不限，两
者各自以命名项名称开始。

## <span class="concord-new-field">参数值的使用</span>

### <span class="concord-new-title">{host}</span> {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

旧式行与 Surge 段的行中，`{名}` 所在位置是参数的文本值。数字与布
尔参数也是其文本写法。

#### <span class="concord-new-title">替换时机</span>

```text
^https://api\.example\.com/ header-add X-Host {host}
```

该替换在整行按其语法读取之前完成。替换结果是行文本的一部分。

### <span class="concord-new-title">${host}</span> {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

#### <span class="concord-new-title">旧式行与 Surge 段</span>

```text
^https://api\.example\.com/ header-add X-Host ${host}
```

旧式行与 Surge 段的行中，`${名}` 是参数的文本值，替换在整行按其
语法读取之前完成。

#### <span class="concord-new-title">新式行条件</span>

```text
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

新式行中，条件里的 `${名}` 是声明类型的值：`switch` 为布尔，
`type=number` 为数字，其余为字符串。双引号串里的 `${名}`
是该值的文本。反引号串中不作替换。

### <span class="concord-new-title">{{{host}}}</span> {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{名}}}` 同 Surge，用在旧式行与 Surge
段的行中，所在位置是参数的文本值。

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

新式脚本的参数写 `{${名}, ${名}}` 时形成一个参数对象。

#### <span class="concord-new-title">键与值</span>

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

键是参数名，值保留声明类型，见
[新式脚本](script.md#script-new)。

### <span class="concord-new-title">argument=[{host},{enabled}]</span> {#argument-list}

```text
argument=[{host},{enabled}]
```

旧式脚本行的 `argument=[{名},{名}]`
形成一个参数对象：参数按名对应，类型保留。

### <span class="concord-new-title">argument={host,enabled}</span> {#argument-set}

```text
argument={host,enabled}
```

旧式脚本行的 `argument={名,名}`
形成一个参数对象：参数按名对应，类型保留。

#### <span class="concord-new-title">无值参数</span>

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

`input`/`select` 没有缺省值且未填值时，参数没有值。脚本参数
对象中记为 `null`。

#### <span class="concord-new-title">enable / timeout</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable`、`timeout` 选项中无值参数的生效值见
[新式脚本](script.md#script-new) 的对应选项。
