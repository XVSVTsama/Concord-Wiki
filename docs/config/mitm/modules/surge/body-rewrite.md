# <span class="concord-new-title">正文重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#body-rewrite-page}

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

方向前缀必填，形式为正则或 jq；正文重写受门控：流式正文、gRPC、资源压力、编码条件不满足或无法取得资源租约时跳过，通过这些条件后才按行执行。行进入配置 `mitm.body-rewrite`、跟在配置自身行之后（模块间按模块顺序、段内按行序，省略本段时该列表保持不变），命中的行全部按顺序执行、后面的行看到前面改过的正文。
