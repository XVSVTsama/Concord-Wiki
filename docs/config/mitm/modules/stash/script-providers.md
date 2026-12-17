# <span class="concord-new-title">管理脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script-providers}

`script-providers` 按脚本名给出脚本本体，键与 `http.script`、`cron.script` 的 `name` 对应，同一项可被多处以同一 `name` 引用：

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

脚本本体取同项的 `url`、`path`、`payload` 之一，优先级即此序。

## <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/clean.js
```

类型：字符串。省略时取同项的 `path`，再无则取 `payload`。

## <span class="concord-new-field">path</span> {#path}

```yaml
    path: clean.js
```

类型：字符串。`http://` 或 `https://` 开头时按远程 URL 读取；其他写法必须对应模块附件，缺少附件时该脚本被拒绝或忽略。省略时取同项的 `payload`；`url` 已给时以 `url` 为准。

## <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload: |
      $done();
```

类型：字符串，脚本全文。省略时脚本本体取同项的 `url` 或 `path`。
