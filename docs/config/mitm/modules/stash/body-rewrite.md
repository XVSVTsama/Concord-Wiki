# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-body-rewrite}

类型：列表，每项一个字符串。省略时：无正文重写条目。

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

## <span class="concord-new-title">`^https://api\.example\.com/ response-jq del(.ads)`</span> {#body-rewrite-form}

阶段写 `request` 或 `response`；命中的项全部按列表顺序执行，后面的项看到前面改过的正文。

## <span class="concord-new-title">键路径</span> {#body-rewrite-key-path}

键路径同 Loon，如 `data.ads[0].id`，可带 `$` 或 `$.` 前缀；`json-add`、`json-replace` 写入的值写成 JSON 时为该 JSON 值，否则为该字符串。`json-add`、`json-replace`、`json-del` 的参数按空白分词；前两者再将路径和值配对，路径和值中不能直接保留空格。

## <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

参数是正则与替换成对，可多对，每对都不含空格，替换可引用捕获组；逐对执行，后一对看到前一对的结果。

## <span class="concord-new-title">jq</span> {#body-rewrite-jq}

参数是 jq 表达式，取行尾余下文本，可含空格；对正文跑 jq。正文不是合法 JSON 时保留原文。

## <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

参数是键路径与值成对；只写缺失或为 `null` 的路径。

## <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

参数是键路径与值成对；只动既非 `null` 也非 `false` 的路径。

## <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

参数是键路径；只删既非 `null` 也非 `false` 的路径。
