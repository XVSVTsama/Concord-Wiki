# <span class="concord-new-title">头部重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#header-rewrite-page}

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

方向前缀省略时为 `http-request`；支持 `header-add`、`header-del`、`header-replace`、`header-replace-regex`、`header-text-replace`。行进入配置 `mitm.header-rewrite`、跟在配置自身行之后（模块间按模块顺序、段内按行序，省略本段时该列表保持不变），命中的行全部按顺序执行、后面的行看到前面改过的头部，请求头重写在 URL 重写之前，响应头重写在响应正文重写之前。
