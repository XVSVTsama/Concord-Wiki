# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-body-rewrite}

HTTP 正文改写按 URL 正则匹配请求，修改请求正文或响应正文。类型为列表，每项按“URL 正则、动作、表达式”书写；按配置顺序执行，后面的规则会看到前面规则产生的正文。Stash 会自动处理压缩正文。

```yaml
http:
  body-rewrite:
    - '^https://api\.example\.com/ response-replace-regex old new'
    - '^https://api\.example\.com/ response-jq del(.debug) | .name = "Stash"'
    - '^https://api\.example\.com/ response-json-replace data.name "Stash"'
    - '^https://api\.example\.com/ response-json-add meta.enabled true'
    - '^https://api\.example\.com/ response-json-del debug internal.trace'
```

## <span class="concord-new-title">`^https://api\.example\.com/ response-jq del(.ads)`</span> {#body-rewrite-form}

动作以 `request-` 开头时修改请求正文，以 `response-` 开头时修改响应正文。

## <span class="concord-new-title">键路径</span> {#body-rewrite-key-path}

JSON 动作的路径不需要以点开头，也可以用 `items[0].name` 访问数组元素。值写成 jq/JSON 字面量，并作为不含空格的单个参数。

## <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

`request-replace-regex` 和 `response-replace-regex` 接受一组或多组“正则 替换”参数。每组正则全局匹配并按书写顺序执行；替换可使用 `$1`、`${1}`、`$0` 和 `$$`。

## <span class="concord-new-title">jq</span> {#body-rewrite-jq}

`request-jq` 和 `response-jq` 将正文作为 JSON 输入，用 jq 表达式生成新的 JSON 正文；可组合赋值、删除、筛选和管道操作。

## <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

动作格式为“路径 值 [路径 值 ...]”；路径缺失或当前值为 `null` 时写入，已有非 `null` 值会保留。

## <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

动作格式为“路径 值 [路径 值 ...]”；当前值既不是 `null` 也不是 `false` 时才替换。

## <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

动作格式为“路径 [路径 ...]”；当前值既不是 `null` 也不是 `false` 时才删除。
