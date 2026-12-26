# body-rewrite {#http-body-rewrite}

HTTP 正文改写通过 URL 正则选择请求，并在请求阶段或响应阶段修改正文。配置为字符串列表，每项依次写 URL 正则、动作和动作参数；命中的规则按配置顺序执行，后一条规则会处理前一条规则改写后的正文。读取正文时会先解码压缩内容；只要正文发生改动，旧的内容编码头会被移除，结果以未压缩形式继续发送。

```yaml
http:
  body-rewrite:
    - '^https://api\.example\.com/ response-replace-regex old new'
    - '^https://api\.example\.com/ response-jq del(.debug) | .name = "Stash"'
    - '^https://api\.example\.com/ response-json-replace data.name "Stash"'
    - '^https://api\.example\.com/ response-json-add meta.enabled true'
    - '^https://api\.example\.com/ response-json-del debug internal.trace'
```

## `^https://api\.example\.com/ response-jq del(.ads)` {#body-rewrite-form}

动作名以 `request-` 或 `response-` 开头，分别作用于请求正文或响应正文，其余部分决定改写方式；上例中的 `del(.ads)` 是 `jq` 动作的表达式。

## 键路径 {#body-rewrite-key-path}

JSON 类动作（`json-add`、`json-replace`、`json-del`）的路径不要求以点开头，也支持 `items[0].name` 这样的数组下标写法，以 `.` 或 `$` 开头的常见写法同样可以识别。路径和值按空白分隔，因此每个路径、每个值都必须是不含空白的单个参数；值能解析为 JSON 时按 JSON 字面量使用，否则按字符串处理。

## replace-regex {#body-rewrite-replace-regex}

`request-replace-regex` 与 `response-replace-regex` 接受一组或多组“正则 替换”参数。每组都会替换正文中的全部匹配，各组按书写顺序依次作用于上一步的结果；正则和替换文本都以空白分词，不能包含空白，替换文本支持 `$1`、`${1}`、`$0` 与 `$$` 等捕获与转义写法。

## jq {#body-rewrite-jq}

`request-jq` 与 `response-jq` 把正文解析为 JSON，执行 jq 表达式并序列化结果。表达式可以包含赋值、删除、筛选和管道等操作，也允许出现空格。正文不是合法 JSON、表达式没有输出或执行失败时，这一步不会改动正文。

## json-add {#body-rewrite-json-add}

`request-json-add` 与 `response-json-add` 的格式为“路径 值 [路径 值 ...]”。只有当目标路径缺失或当前值为 `null` 时才写入给定值；已有非 `null` 值（包括 `false`）不会被覆盖。

## json-replace {#body-rewrite-json-replace}

`request-json-replace` 与 `response-json-replace` 同样接收成对的“路径 值”。只有当前值既不是 `null` 也不是 `false` 时才替换，缺失的路径不会自动创建。

## json-del {#body-rewrite-json-del}

`request-json-del` 与 `response-json-del` 接收“路径 [路径 ...]”。只有当前值既不是 `null` 也不是 `false` 时才删除；路径不存在时不会产生错误。
