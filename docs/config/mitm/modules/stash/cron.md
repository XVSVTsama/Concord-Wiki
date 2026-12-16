# <span class="concord-new-title">cron</span> <span class="concord-new-badge">✦ Concord 新增</span> {#cron}

`cron.script` 每项的写法同 [`http.script`](http.md#http-script)，
触发条件为 cron 表达式：

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

| 名称 | 说明 |
|---|---|
| `cron` | cron 表达式，必填 |

## script-providers {#script-providers}

`script-providers` 按脚本名给出脚本本体。键与
`http.script`、`cron.script` 的 `name` 对应：

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `url` | 字符串 | — | 脚本 URL |
| `path` | 字符串 | — | 脚本路径 |
| `payload` | 字符串 | — | 脚本全文 |

三者都给时最终生效的是 `url` 的脚本；不给 `url` 时为
`path` 的脚本；`url`、`path` 都不给时为 `payload`。
