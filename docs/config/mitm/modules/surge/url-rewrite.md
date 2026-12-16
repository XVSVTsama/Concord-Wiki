# <span class="concord-new-title">URL 重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#url-rewrite-page}

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

动作省略时为 `header`，`reject` 等动作以 `_` 占替换 URL 的位置；行进入配置 `mitm.url-rewrite`、跟在配置自身行之后（模块间按模块顺序、段内按行序，省略本段时该列表保持不变），只执行第一条命中的行，`header` 改写后的新 URL 再由 `[Map Local]` 判定命中，拒绝与重定向直接应答。
