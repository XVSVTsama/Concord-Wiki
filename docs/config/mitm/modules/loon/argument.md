# <span class="concord-new-title">参数</span> <span class="concord-new-badge">✦ Concord 新增</span> {#argument}

一行声明一个参数，参数值可在模块设置中更改：

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

等号左侧是参数名，右侧第一项是控件，其后是值与命名项，
各项以逗号分隔。双引号括起的值可含逗号，引号不属于值。

## <span class="concord-new-field">控件</span>

| 控件 | 值 | 缺省值 |
|---|---|---|
| `input` | 任意文本，可不给 | 首个值；不给则为空 |
| `select` | 至少一个选项 | 首个选项 |
| `switch` | 只取 `true` / `false` | 首个值；不给则 `false` |

### <span class="concord-new-title">文本输入控件（input）</span> {#input}

```text
host = input,api.example.com,tag=接口域名
```

`input` 是文本输入控件。值是任意文本，首个值是缺省值；
不给值时缺省为空，参数在未填值时没有值。未声明 `type` 时
参数值是字符串，`type=number` 时是数字。值位于控件与命名项
之间，双引号括起的值可含逗号。

### <span class="concord-new-title">单选控件（select）</span> {#select}

```text
level = select,1,2,3,type=number,tag=等级
```

`select` 是单选控件，控件之后的每个值是一个选项，
至少一个。首个选项是缺省值，参数值是选中的选项。
未声明 `type` 时选项是字符串，`type=number` 时每个选项
都是数字，参数值也是数字。

### <span class="concord-new-title">开关控件（switch）</span> {#switch}

```text
enabled = switch,true,tag=启用
```

`switch` 是开关控件，值只取 `true` 与 `false`。
首个值是缺省值；不给值时缺省为 `false`。参数值是布尔值，
与 `type=boolean` 搭配，未声明 `type` 时也是布尔值。

## <span class="concord-new-field">命名项</span>

值之后是命名项：

| 名称 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | 按控件 | 声明参数的类型 |
| `tag` | 文本，可含逗号 | 无 | 设置界面显示的标签 |
| `desc` | 文本，可含逗号 | 无 | 设置界面显示的说明 |

### <span class="concord-new-title">参数类型（type）</span> {#type}

```text
price = input,9.99,type=number
```

`type` 声明参数值的类型，取 `string`、`number` 或
`boolean`，名称与取值不区分大小写。`string` 与 `number`
同 `input`、`select` 搭配，`boolean` 同 `switch` 搭配。
省略时按控件：`input`、`select` 为 `string`，
`switch` 为 `boolean`。`type=number` 时声明的值都是数字，
参数值以数字形式进入新式行与脚本参数对象；文本替换处
仍是该值的文本。

### <span class="concord-new-title">显示标签（tag）</span> {#tag}

```text
host = input,api.example.com,tag=接口域名
```

`tag` 是设置界面显示的标签，值是文本，省略时无标签。
`tag` 的值可含逗号：其后不带命名项名称的逗号分段都属于
`tag` 的文本，直到下一个命名项为止。因此参数的值写在
`tag` 之前。`tag` 只决定显示文字，不改变参数值。

### <span class="concord-new-title">显示说明（desc）</span> {#desc}

```text
enabled = switch,true,tag=启用,desc=示例说明
```

`desc` 是设置界面显示的说明，值是文本，省略时无说明。
与 `tag` 相同，`desc` 的值可含逗号，其后不带命名项名称
的逗号分段都属于 `desc` 的文本。`desc` 只决定显示文字，
不改变参数值；与 `tag` 的先后不限，两者各自以命名项
名称开始。

## <span class="concord-new-field">参数值的使用</span>

### <span class="concord-new-title">旧式行与 Surge 段中的文本替换</span>

```text
^https://api\.example\.com/ header-add X-Host {host}
```

旧式行与 Surge 段的行中，`{名}`、`${名}` 与 `{{{名}}}`（同 Surge）
所在位置是参数的文本值，数字与布尔参数也是其文本写法；
该替换在整行按其语法读取之前完成，替换结果是行文本的一部分。

### <span class="concord-new-title">新式行中的参数值</span>

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

新式行中，条件里的 `${名}` 是声明类型的值：`switch` 为布尔，
`type=number` 为数字，其余为字符串；双引号串里的 `${名}` 是该值的
文本。反引号串中不作替换。

### <span class="concord-new-title">脚本参数对象</span>

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

新式脚本的 `{${名}, ${名}}`（见[新式脚本](script.md#script-new)）与
旧式脚本行的 `argument=[{名},{名}]`、`argument={名,名}` 都形成一个
参数对象：多个参数按名对应，键是参数名，值保留声明类型。

`input`/`select` 没有缺省值且未填值时，参数没有值；
脚本参数对象中记为 `null`。`enable`、`timeout` 选项中无值参数的
生效值见 [新式脚本](script.md#script-new) 的对应选项。
