# <span class="concord-new-title">[Argument]</span> <span class="concord-new-badge">✦ Concord 新增</span> {#argument}

一行声明一个参数，参数值可在模块设置中更改：

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

## 控件

| 控件 | 值 | 缺省值 |
|---|---|---|
| `input` | 任意文本，可不给 | 首个值；不给则为空 |
| `select` | 至少一个选项 | 首个选项 |
| `switch` | 只取 `true` / `false` | 首个值；不给则 `false` |

## 命名项

值之后是命名项：

| 名称 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | 按控件 | 声明参数的类型 |
| `tag` | 文本，可含逗号 | 无 | 设置界面显示的标签 |
| `desc` | 文本，可含逗号 | 无 | 设置界面显示的说明 |

`type=number`、`type=string` 与 `input`/`select` 搭配，
`type=number` 的值是数字；`type=boolean` 与 `switch` 搭配。
`tag`、`desc` 的值可含逗号。

```text
host = input,api.example.com,tag=接口域名
level = select,1,2,3,type=number,tag=等级
enabled = switch,true,tag=启用,desc=示例说明
```

## 参数值的使用

| 写法 | 用在 | 说明 |
|---|---|---|
| `{名}`、`${名}` | 旧式行、Surge 段的行 | 该写法对应参数的文本值 |
| `{{{名}}}` | 同上 | 同 Surge |
| `${名}`（条件、双引号串中） | 新式行 | 值是声明类型：`switch` 为布尔，`type=number` 为数字，其余为字符串 |
| `{${名}, ${名}}` | 新式脚本的参数 | 多个参数按名对应，类型保留，[新式脚本](script.md#script-new) |
| `argument=[{名},{名}]`、`argument={名,名}` | 旧式脚本行 | 参数按名对应，类型保留 |

`input`/`select` 没有缺省值且未填值时，参数没有值；
脚本参数对象中记为 `null`。`enable`、`timeout` 选项中无值参数的
生效值见 [新式脚本](script.md#script-new) 的对应选项。
