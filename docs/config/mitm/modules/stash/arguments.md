# <span class="concord-new-title">覆写参数</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

`arguments` 是参数名到声明的映射，参数值在启用时选定：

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

上例含 `select`、`input` 与 `switch` 三种 `type`。每个参数名是
`arguments` 的一个键，其值是含下文各键的映射；引用写法见
[`${args.region}`](#args-fill)。

## <span class="concord-new-field">type</span> {#type}

取值：`input`、`select`、`switch`。省略时：按 `input`。

```yaml
    type: select
```

`type` 位于每个参数声明内，决定该参数的控件形态与值的类型。`switch` 与数字参数在整串引用处保留布尔/数字类型，见[填充](#args-fill)；其余参数的值为字符串。

### <span class="concord-new-title">input</span> {#input}

```yaml
  retries:
    type: input
    value-type: integer
    default: 3
```

`input` 为文本输入。

### <span class="concord-new-title">select</span> {#select}

```yaml
  region:
    type: select
    default: HK
    options: [HK, JP]
```

`select` 在 [`options`](#options) 中选一。

### <span class="concord-new-title">switch</span> {#switch}

```yaml
  verbose:
    type: switch
```

`switch` 的值为布尔。

## <span class="concord-new-field">title</span> {#title}

类型：字符串。省略时：空。

```yaml
    title: Region
```

`title` 是该参数的标题，与参数名（`arguments` 的键）相互独立：
引用处写的是参数名，`title` 只随声明给出，不参与
`${args.<名>}` 的匹配。

## <span class="concord-new-field">description</span> {#description}

类型：字符串。省略时：空。

```yaml
    description: 地区
```

`description` 是该参数的说明文字，位置与 `title` 相同，
在同一参数声明内；它不改变参数值，也不参与引用匹配。

## <span class="concord-new-field">default</span> {#default}

类型：任意标量（字符串、数字、布尔）。省略时：空；`type: switch` 时为 `false`。

```yaml
    default: HK
```

`default` 是未选定值时该参数的值。选定值存在时以选定值为准。
`switch` 的 `default` 写 `true` / `false`；数字参数的
`default` 写数字，如上例 `retries` 的 `3`。

## <span class="concord-new-field">options</span> {#options}

类型：列表。省略时：空。

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

`options` 给出 `type: select` 的选项，顺序即选项顺序。每项写成 `{value, label}` 或直接写值。选项全为整数时，参数值为数字，整串引用处为数字类型。

### <span class="concord-new-title">value</span> {#options-value}

```yaml
      - value: HK
        label: Hong Kong
```

`value` 为选项值。

### <span class="concord-new-title">label</span> {#options-label}

```yaml
      - value: HK
        label: Hong Kong
```

`label` 为该项的标签文字。

## <span class="concord-new-field">value-type</span> {#value-type}

取值：`integer`。省略时：参数值按字符串（`options` 全为整数的 `select` 除外）。

```yaml
    value-type: integer
```

它与 `type` 并列写在同一声明内，常与 `input` 同用，如上例 `retries`。

### <span class="concord-new-title">integer</span> {#integer}

```yaml
    value-type: integer
```

`value-type: integer` 使该参数的值为数字：整串引用处最终为数字，串内引用处为数字的文本。

## <span class="concord-new-field">${args.region}</span> {#args-fill}

`${args.<名>}` 引用处最终为选定值；未选定时为声明的
`default`：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

引用出现在映射的值与列表项的字符串中，嵌套的映射与列表中
同样填充；映射的键名处不填充。同一字符串可含多处引用，
逐处替换。

### <span class="concord-new-title">`timeout: "${args.retries}"`</span> {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

最终值保留参数类型：`switch` 为布尔，数字参数为数字，其余为字符串。

### <span class="concord-new-title">`argument: "region=${args.region}"`</span> {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

该处为值的文本。

### <span class="concord-new-title">`${args.region|json}`</span> {#args-json}

```yaml
      argument: "${args.region|json}"
```

该处为该值的 JSON 写法：字符串带引号，布尔与数字为其 JSON 形式。

### <span class="concord-new-title">`$${args.region}`</span> {#args-escaped}

```yaml
      argument: "$${args.region}"
```

最终为字面文本 `${args.region}`。

### <span class="concord-new-title">`${args.undeclared}`</span> {#args-undeclared}

```yaml
      argument: "${args.undeclared}"
```

未声明的引用最终仍为该引用文本。

## YAML 锚点与合并键 {#yaml-anchors}

别名（`*名`）处最终为锚点（`&名`）处的内容；合并键
（`<<`）把被合并映射的键带入当前映射：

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

上例第二项最终为 `name: clean-copy`、`type: response` 与
锚点项的 `match`。合并键的值是映射或映射列表；最终同名键
取显式写的值，值为映射列表时取靠前映射的值。
