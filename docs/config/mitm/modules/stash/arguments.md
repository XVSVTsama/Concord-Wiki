# <span class="concord-new-title">覆写参数</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

`arguments` 用于为覆写声明可填写的参数。参数只在当前覆写中生效，不会写入最终配置；正文中用 `${args.<参数名>}` 引用，声明顺序就是表单显示顺序：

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

取值为 `input`、`select` 或 `switch`，省略时为 `input`。`input` 是输入框，`select` 是单选列表，`switch` 是开关；开关值为布尔值。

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

类型：列表，仅用于 `type: select`。每项可以是标量，也可以是 `{value, label}`；`value` 是写入配置的值，`label` 是表单显示文字。选项值须同为字符串或同为整数且不能重复；`default` 必须是其中一个值。

## <span class="concord-new-field">value-type</span> {#value-type}

```yaml
    value-type: integer
```

取值为 `integer`。用于 `input` 时把参数作为整数；省略时文本参数为字符串，`select` 的类型由其选项值决定。

## <span class="concord-new-field">${args.region}</span> {#args-fill}

`${args.<名>}` 只能出现在覆写正文的值中，不能出现在键名、展示字段或参数声明中。引用会递归填充映射和列表中的字符串；用户填写的内容不会再次展开：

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

字符串只有一个引用时保留参数类型：开关为布尔、整数参数为数字，其余为字符串。

### <span class="concord-new-title">串内引用</span> {#args-in-string}

```yaml
      argument: "region=${args.region}"
```

该处为值的文本。

### <span class="concord-new-title">`${args.region|json}`</span> {#args-json}

```yaml
      argument: "${args.region|json}"
```

`|json` 将值编码为 JSON：字符串带引号并转义特殊字符，布尔和数字按 JSON 原样输出，适合拼入脚本的 JSON 参数。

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
