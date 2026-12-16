# <span class="concord-new-title">arguments</span> <span class="concord-new-badge">✦ Concord 新增</span> {#arguments}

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

上例含 `select`、`input` 与 `switch` 三种 `type`。

| 名称 | 取值 | 默认 | 说明 |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | 控件形态 |
| `title` | 字符串 | 空 | 标题 |
| `description` | 字符串 | 空 | 说明 |
| `default` | 任意标量 | 空；`switch` 为 `false` | 未给值时的缺省值 |
| `options` | 列表 | 空 | `select` 的选项 |
| `value-type` | `integer` | — | 写 `integer` 时参数值为数字 |

- `options` 每项写成 `{value, label}` 或直接写值；
  `{value, label}` 中的 `value` 为选项值。
- 选项全为整数时，参数值为数字。

## ${args.<名>} 填充 {#args-fill}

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

| 写法 | 说明 |
|---|---|
| 整串只有一个引用，如 `timeout: "${args.retries}"` | 最终值保留参数类型：`switch` 为布尔，数字参数为数字，其余为字符串 |
| 串内引用，如 `https://${args.region}.example.com/` | 该处为值的文本 |
| `${args.<名>\|json}` | 该处为该值的 JSON 写法 |
| `$${args.<名>}` | 最终为字面文本 |
| 未声明的引用 | 最终仍为该引用文本 |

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
