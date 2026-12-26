# 定时任务 {#cron}

`cron` 段只识别 `script` 一个键；定时脚本的本体由顶层 [`script-providers`](script-providers.md#script-providers) 按名称提供：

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

## script {#cron-script}

类型：列表，每项是一个映射，省略时不注册任何定时脚本。每项通过 `name` 引用 `script-providers` 中的同名脚本，并由五段或六段 cron 表达式触发；列表顺序就是声明顺序，各项独立计算下一次运行时间。

### name {#cron-name}

```yaml
    - name: daily
```

类型：字符串，必填。它是脚本名，也是 `script-providers` 的键；运行时读取同名提供者的 `url`、`path` 或 `payload`。

### cron {#script-cron}

```yaml
      cron: "0 9 * * *"
```

类型：字符串，必填。五段依次表示分、时、日、月、周，六段时在最前面增加秒，按设备本地时间触发；例如 `*/5 * * * *` 每 5 分钟运行一次。

每个字段都可写 `*`、`?`、单值、逗号列表、`a-b` 范围和 `/步长`。月份可使用 `jan` 至 `dec`，星期可使用 `sun` 至 `sat`，且 `0` 和 `7` 都表示周日；当“日”和“周”字段都受限时，任一命中就会触发。设备休眠错过多个触发时刻时，恢复后只会补跑一次；如果同一脚本上一次尚未结束，本次触发会被跳过。

### timeout {#cron-timeout}

```yaml
      timeout: 10
```

类型：数字，单位为秒，可带小数。省略时使用脚本默认的 5 秒；它限制单次运行的时长，上限为 3600 秒，超过时按 3600 秒处理，语义与 [`http.script` 的 `timeout`](script.md#script-timeout) 相同。

### argument {#cron-argument}

```yaml
      argument: "region=${args.region}"
```

类型：字符串，省略时脚本中不存在 `$argument`。这是传给脚本的参数，脚本侧通过 `$argument` 读取；如果包含 `${args.<名>}`，会先按[参数填充规则](arguments.md#args-fill)展开。
