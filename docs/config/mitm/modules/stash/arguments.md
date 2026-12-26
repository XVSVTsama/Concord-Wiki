# 覆写参数 {#arguments}

`arguments` 用来声明覆写可接受的参数，并据此生成参数表单。这些声明不会进入最终配置；覆写正文通过 `${args.<参数名>}` 引用参数。参数在映射中的书写顺序就是表单中的展示顺序：

```yaml
arguments:
  region:
    type: select
    title: Region
    default: HK
    options:
      - value: HK
        label: Hong Kong
      - JP
  retries:
    type: input
    value-type: integer
    default: 3
  verbose:
    type: switch
```

## type {#type}

```yaml
    type: select
```

可选 `input`、`select` 或 `switch`，未写时为 `input`。三种类型分别对应输入框、单选列表和开关，其中开关的取值是布尔值。

## title {#title}

```yaml
    title: Region
```

类型：字符串，省略时为空。它是参数的显示标题，与参数名相互独立：正文引用使用参数名，`title` 不参与 `${args.<名>}` 的解析。

## description {#description}

```yaml
    description: 地区
```

类型：字符串，省略时为空。仅用于界面说明，既不改变参数值，也不参与引用匹配。

## default {#default}

```yaml
    default: HK
```

类型：字符串、数字或布尔等标量，读取后以文本保存；省略时为空字符串，`type: switch` 省略时为 `false`。用户未提供值时使用默认值，已提供值时以用户值为准。

## options {#options}

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

类型：列表，省略时为空。它列出 `type: select` 的可选项，书写顺序就是展示顺序；每项可写标量或 `{value, label}` 映射，映射项只把 `value` 作为选项值，`label` 仅供显示。当所有选项值都是整数时，该参数按数字型处理，整串引用得到数字。

## value-type {#value-type}

```yaml
    value-type: integer
```

可取 `integer`。未设置时参数值按字符串处理，选项全为整数的 `select` 除外。设为 `integer` 后，参数值按 JSON Number 解析：整串引用得到数字，嵌在文本中的引用写入数字的文本形式；解析只要求是 JSON 数字，不要求必须是整数。

## ${args.region} {#args-fill}

`${args.<名>}` 可出现在覆写正文的值中；键名、元数据展示字段和参数声明本身不会做这种替换。替换会递归进入映射与列表，并且只执行一次，用户填写的内容不会被再次展开：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

### 整串引用 {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

字符串恰好只有一个对已声明参数的引用时，结果保留参数类型：开关得到布尔值，数值型参数得到 JSON 数字，其余得到字符串。

### 串内引用 {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

引用与其它文字拼接时，按参数值的文本形式展开。

### `${args.region|json}` {#args-json}

```yaml
      argument: "${args.region|json}"
```

`|json` 把参数值编码为 JSON 文本：字符串带引号并转义特殊字符，布尔值与数字按 JSON 原样写出，用于嵌入脚本所需的 JSON 参数。

### `$${args.region}` {#args-escaped}

```yaml
      argument: "$${args.region}"
```

开头的 `$$` 用于转义，最终得到字面量 `${args.region}`。

### `${args.undeclared}` {#args-undeclared}

```yaml
      argument: "${args.undeclared}"
```

引用未在 `arguments` 中声明时，保持原文本不变。

## YAML 锚点与合并键 {#yaml-anchors}

别名 `*名` 会展开为锚点 `&名` 处的内容。合并键 `<<` 把来源映射的键并入当前映射，来源可以是映射或映射列表；显式写出的同名键优先，来源为列表时位置靠前的映射优先：

```yaml
http:
  script:
    - &clean
      name: clean
      type: response
      match: ^https://api\.example\.com/
    - <<: *clean
      name: clean-copy
```

上例第二项的 `name` 为 `clean-copy`，并从锚点继承 `type` 与 `match`。
