# <span class="concord-new-title">覆写参数</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

`arguments` 是参数名到声明的映射，每个参数名是一个键、其值是含下文各键的映射，参数值在启用时选定，引用写法见 [`${args.region}`](#args-fill)：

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

## <span class="concord-new-field">type</span> {#type}

```yaml
    type: select
```

取值：`input`、`select`、`switch`，省略时按 `input`；`switch` 的值为布尔，`switch` 与数字参数在整串引用处保留布尔/数字类型、其余参数的值为字符串，见[填充](#args-fill)。

## <span class="concord-new-field">title</span> {#title}

```yaml
    title: Region
```

类型：字符串，省略时为空；该参数的标题，与参数名相互独立，引用处写的是参数名，`title` 不参与 `${args.<名>}` 的匹配。

## <span class="concord-new-field">description</span> {#description}

```yaml
    description: 地区
```

类型：字符串，省略时为空；不改变参数值，也不参与引用匹配。

## <span class="concord-new-field">default</span> {#default}

```yaml
    default: HK
```

类型：任意标量（字符串、数字、布尔），省略时为空、`type: switch` 时为 `false`；未选定值时该参数的值，选定值存在时以选定值为准。

## <span class="concord-new-field">options</span> {#options}

```yaml
    options:
      - value: HK
        label: Hong Kong
      - JP
```

类型：列表，省略时为空；给出 `type: select` 的选项、顺序即选项顺序，每项写标量或 `{value, label}`；映射项只读取 `value`，`label` 不保留为选项值。选项全为整数时参数值为数字、整串引用处为数字类型。

## <span class="concord-new-field">value-type</span> {#value-type}

```yaml
    value-type: integer
```

取值：`integer`，省略时参数值按字符串（`options` 全为整数的 `select` 除外）；`value-type: integer` 使该参数的值接受 JSON Number，整串引用处最终为数字、串内引用处为数字的文本，不校验是否为整数。

## <span class="concord-new-field">${args.region}</span> {#args-fill}

`${args.<名>}` 引用处最终为选定值，未选定时为声明的 `default`；引用出现在映射的值与列表项的字符串中，嵌套的映射与列表中同样填充，映射的键名处不填充，同一字符串可含多处引用、逐处替换：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

### <span class="concord-new-title">整串引用</span> {#args-whole-string}

```yaml
      timeout: "${args.retries}"
```

最终值保留参数类型：`switch` 为布尔、数字参数为数字、其余为字符串。

### <span class="concord-new-title">串内引用</span> {#args-in-string}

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

别名（`*名`）处最终为锚点（`&名`）处的内容；合并键（`<<`）把被合并映射的键带入当前映射，其值是映射或映射列表：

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

上例第二项最终为 `name: clean-copy` 加锚点的 `type` 与 `match`；同名键取显式写的值，值为映射列表时取靠前映射的值。
