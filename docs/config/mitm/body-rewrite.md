---
description: "Concord MITM 重写行 body-rewrite：请求与响应正文的正则与 jq 替换。"
---

# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#body-rewrite}

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

## <span class="concord-new-field">方向前缀</span> {#body-rewrite-direction}

方向前缀必填。

## <span class="concord-new-field">执行顺序</span> {#body-rewrite-order}

命中的行全部按列表顺序执行。后面的行看到前面改过的正文。

## <span class="concord-new-field">压缩正文</span> {#body-rewrite-compressed}

压缩正文以解码后的文本参与命中判定与改写。改写后的正文为 UTF-8 文本，不带 `Content-Encoding`。

## <span class="concord-new-field">正则形式</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-field">成对出现</span> {#body-regex-pairs}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

正文正则与替换成对出现，可有多对。按顺序逐对执行，后一对看到前一对的结果。

### <span class="concord-new-field">^ 与 $</span> {#body-regex-line-anchors}

`^`、`$` 分别命中每行行首与行尾。

### <span class="concord-new-field">. 与 (?s)</span> {#body-regex-dot}

`.` 不跨行。`(?s)` 表示跨行。

### <span class="concord-new-field">全部命中</span> {#body-regex-all-matches}

正文内全部命中都换。替换可引用捕获组。

### <span class="concord-new-field">含空格的正则与替换</span> {#body-regex-quoting}

```text
http-response ^https://api\.example\.com/ "vip": false "vip": true
```

## <span class="concord-new-field">jq 形式</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### <span class="concord-new-field">表达式取行尾余下文本</span> {#body-jq-expression}

jq 表达式取行尾余下全部文本，可含空格与引号。整体被一对引号括起时，引号去掉。

### <span class="concord-new-field">单个 JSON 值</span> {#body-jq-single-value}

正文为单个 JSON 值。表达式给出的第一个值成为新正文。

### <span class="concord-new-field">empty</span> {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

表达式无输出，如 `empty`，正文保持原样。

### <span class="concord-new-field">嵌套层数与时限</span> {#body-jq-limits}

正文 JSON 嵌套层数上限为 128 层。整阶段时限为 5 秒。
