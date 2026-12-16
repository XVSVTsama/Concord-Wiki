# <span class="concord-new-title">定时任务与管理脚本（cron、script-providers）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#cron}

`cron` 下只有 `script` 一个键，其每项是一个定时脚本；
脚本本体由顶层 [`script-providers`](#script-providers) 按名给出：

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
      timeout: 10
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

## <span class="concord-new-field">script</span> {#cron-script}

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

- 类型：列表，每项是一个映射。
- 省略时：无定时脚本。

每项的写法同 [`http.script`](http.md#http-script) 的同名字段，
触发条件换成 [`cron`](#script-cron) 表达式：`name` 对应
`script-providers` 中同名项，`timeout`、`argument` 的含义
与 `http.script` 相同。列表顺序即声明顺序，各项独立计时。

### <span class="concord-new-field">name</span> {#cron-name}

```yaml
    - name: daily
```

- 类型：字符串，必填。

`name` 是脚本名，也是 `script-providers` 的键：该项运行的
脚本本体取 `script-providers` 中同名项的 `url`、`path`
或 `payload`，见下。

### <span class="concord-new-field">cron</span> {#script-cron}

```yaml
      cron: "0 9 * * *"
```

- 类型：字符串，必填。

`cron` 是触发时刻的 cron 表达式：五段依次为分、时、日、
月、周，六段时首段为秒；每段可写 `*`、单值、逗号列表、
`a-b` 范围与 `/步长`，月可写 `jan` 至 `dec`，周可写
`sun` 至 `sat`，周的 `0` 与 `7` 都是周日。日与周都限定时
任一命中即运行，时刻按本地时间。设备休眠错过多个时刻时
醒来只补跑一次；上一次还没跑完时本次跳过。

### <span class="concord-new-field">timeout</span> {#cron-timeout}

```yaml
      timeout: 10
```

- 类型：数字（秒），可带小数。
- 省略时：脚本默认超时 `5` 秒。

`timeout` 是单次运行的超时秒数，上限 `3600` 秒，写得更大
按 `3600` 秒计。含义与
[`http.script` 的 `timeout`](http.md#script-timeout) 相同。

### <span class="concord-new-field">argument</span> {#cron-argument}

```yaml
      argument: "region=HK"
```

- 类型：字符串。
- 省略时：空。

`argument` 是传给脚本的参数，脚本以 `$argument` 读取；
含 `${args.<名>}` 时先按
[填充规则](arguments.md#args-fill) 替换。

## <span class="concord-new-field">script-providers</span> {#script-providers}

`script-providers` 按脚本名给出脚本本体。键与
`http.script`、`cron.script` 的 `name` 对应：

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `url` | 字符串 | — | 脚本 URL |
| `path` | 字符串 | — | 脚本路径 |
| `payload` | 字符串 | — | 脚本全文 |

三者都给时最终生效的是 `url` 的脚本；不给 `url` 时为
`path` 的脚本；`url`、`path` 都不给时为 `payload`。
同一 `script-providers` 项可被多个 `http.script` 与
`cron.script` 项以同一 `name` 引用。

### <span class="concord-new-field">url</span> {#url}

```yaml
  clean:
    url: https://cdn.test/clean.js
```

- 类型：字符串。
- 省略时：取同项的 `path`，再无则取 `payload`。

`url` 是脚本本体的远程地址，位于 `script-providers` 的
某个脚本名之下。

### <span class="concord-new-field">path</span> {#path}

```yaml
  clean:
    path: clean.js
```

- 类型：字符串。
- 省略时：取同项的 `payload`（`url` 已给时以 `url` 为准）。

`path` 是脚本本体的路径，与 `url`、`payload` 并列在同一
脚本名之下，三者的优先顺序见上。

### <span class="concord-new-field">payload</span> {#payload}

```yaml
  daily:
    payload: |
      $done();
```

- 类型：字符串。
- 省略时：脚本本体取同项的 `url` 或 `path`。

`payload` 是脚本全文，直接写在覆写内，常用 YAML 块标量
（`|`）保留换行。它是三者中优先级最低的一项：
`url`、`path` 都不给时才生效。
