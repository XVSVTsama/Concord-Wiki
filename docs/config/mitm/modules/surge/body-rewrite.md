# <span class="concord-new-title">正文重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#body-rewrite-page}

各段的行跟在配置对应列表的自身行之后，模块间按模块顺序，段内按行序。

省略的段对应的配置列表保持不变。

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

方向前缀必填。

### <span class="concord-new-title">正则形式</span>

```text
[Body Rewrite]
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-title">jq 形式</span>

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

### <span class="concord-new-title">位置与执行</span>

行进入配置 `mitm.body-rewrite`，跟在配置自身行之后。

命中的行全部按顺序执行，后面的行看到前面改过的正文。

