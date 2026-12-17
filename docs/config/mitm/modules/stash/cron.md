# <span class="concord-new-title">定时任务</span> <span class="concord-new-badge">✦ Concord 新增</span> {#cron}

`cron` 下只有 `script` 一个键，脚本本体由顶层 [`script-providers`](script-providers.md#script-providers) 按名给出：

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

类型：列表，每项是一个映射，省略时无定时脚本。每项通过 `name` 引用 `script-providers` 中的脚本，使用五段或六段 cron 表达式触发；列表顺序即声明顺序，各项独立计时。

### <span class="concord-new-field">name</span> {#cron-name}

```yaml
    - name: daily
```

类型：字符串，必填；脚本名，也是 `script-providers` 的键，运行的本体取同名项的 `url`、`path` 或 `payload`。

### <span class="concord-new-field">cron</span> {#script-cron}

```yaml
      cron: "0 9 * * *"
```

类型：字符串，必填；五段依次为分、时、日、月、周，六段时首段为秒，按本地时间触发。例如 `*/5 * * * *` 每 5 分钟运行一次。

每段可写 `*`、`?`、单值、逗号列表、`a-b` 范围、`/步长`；月可写 `jan` 至 `dec`，周可写 `sun` 至 `sat` 且 `0` 与 `7` 都是周日，日与周都限定时任一命中即运行。

设备休眠错过多个时刻时醒来只补跑一次；上一次还没跑完时本次跳过。

### <span class="concord-new-field">timeout</span> {#cron-timeout}

```yaml
      timeout: 10
```

类型：数字（秒），可带小数，省略时脚本默认超时 `5` 秒；单次运行的超时秒数，上限 `3600` 秒、写得更大按 `3600` 计，含义与 [`http.script` 的 `timeout`](script.md#script-timeout) 相同。

### <span class="concord-new-field">argument</span> {#cron-argument}

```yaml
      argument: "region=${args.region}"
```

类型：字符串，省略时为空；传给脚本的参数，脚本以 `$argument` 读取，含 `${args.<名>}` 时先按[填充规则](arguments.md#args-fill)替换。
