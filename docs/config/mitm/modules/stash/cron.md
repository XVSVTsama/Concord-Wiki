# <span class="concord-new-title">定时任务与管理脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#cron}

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

类型：列表，每项是一个映射。省略时：无定时脚本。

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

每项的写法同 [`http.script`](http.md#http-script) 的同名字段，触发条件换成 [`cron`](#script-cron) 表达式。

### <span class="concord-new-title">`name` 对应</span> {#cron-script-name-match}

```yaml
cron:
  script:
    - name: daily
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

`name` 对应 `script-providers` 中同名项。

### <span class="concord-new-title">`timeout`、`argument`</span> {#cron-script-shared-fields}

```yaml
      timeout: 10
      argument: "region=HK"
```

`timeout`、`argument` 的含义与 `http.script` 相同。

### <span class="concord-new-title">列表顺序</span> {#cron-script-order}

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
    - name: weekly
      cron: "0 9 * * 1"
```

列表顺序即声明顺序。各项独立计时。

### <span class="concord-new-field">name</span> {#cron-name}

类型：字符串，必填。

```yaml
    - name: daily
```

`name` 是脚本名，也是 `script-providers` 的键。

#### <span class="concord-new-title">脚本本体来源</span> {#cron-name-source}

```yaml
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

该项运行的脚本本体取 `script-providers` 中同名项的 `url`、`path` 或 `payload`，见下。

### <span class="concord-new-field">cron</span> {#script-cron}

类型：字符串，必填。

```yaml
      cron: "0 9 * * *"
```

`cron` 是触发时刻的 cron 表达式。

#### <span class="concord-new-title">五段</span> {#cron-five-fields}

```yaml
      cron: "0 9 * * *"
```

五段依次为分、时、日、月、周。

#### <span class="concord-new-title">六段</span> {#cron-six-fields}

```yaml
      cron: "0 0 9 * * *"
```

六段时首段为秒。

#### <span class="concord-new-title">每段的写法</span> {#cron-field-forms}

```yaml
      cron: "*/15 9-17 * * 1,3,5"
```

每段可写：

- `*`
- 单值
- 逗号列表
- `a-b` 范围
- `/步长`

#### <span class="concord-new-title">`jan` 至 `dec`</span> {#cron-month-names}

```yaml
      cron: "0 9 * jan *"
```

月可写 `jan` 至 `dec`。

#### <span class="concord-new-title">`sun` 至 `sat`</span> {#cron-weekday-names}

```yaml
      cron: "0 9 * * mon"
```

周可写 `sun` 至 `sat`。周的 `0` 与 `7` 都是周日。

#### <span class="concord-new-title">日与周都限定</span> {#cron-day-weekday}

```yaml
      cron: "0 9 1 * mon"
```

日与周都限定时任一命中即运行。时刻按本地时间。

#### <span class="concord-new-title">休眠错过</span> {#cron-sleep-missed}

```yaml
      cron: "0 9 * * *"
```

设备休眠错过多个时刻时，醒来只补跑一次。

#### <span class="concord-new-title">上一次未跑完</span> {#cron-still-running}

```yaml
      cron: "*/5 * * * *"
```

上一次还没跑完时本次跳过。

### <span class="concord-new-field">timeout</span> {#cron-timeout}

类型：数字（秒），可带小数。省略时：脚本默认超时 `5` 秒。

```yaml
      timeout: 10
```

`timeout` 是单次运行的超时秒数，上限 `3600` 秒。

#### <span class="concord-new-title">`timeout: 7200`</span> {#cron-timeout-cap}

```yaml
      timeout: 7200
```

写得更大按 `3600` 秒计。含义与 [`http.script` 的 `timeout`](http.md#script-timeout) 相同。

### <span class="concord-new-field">argument</span> {#cron-argument}

类型：字符串。省略时：空。

```yaml
      argument: "region=HK"
```

`argument` 是传给脚本的参数，脚本以 `$argument` 读取。

#### <span class="concord-new-title">`${args.region}`</span> {#cron-argument-fill}

```yaml
      argument: "region=${args.region}"
```

含 `${args.<名>}` 时先按[填充规则](arguments.md#args-fill)替换。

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

### <span class="concord-new-title">`url`</span> {#script-providers-url-first}

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
    path: clean.js
    payload: |
      $done();
```

三者都给时最终生效的是 `url` 的脚本。

### <span class="concord-new-title">`path`</span> {#script-providers-path-next}

```yaml
script-providers:
  clean:
    path: clean.js
    payload: |
      $done();
```

不给 `url` 时为 `path` 的脚本。

### <span class="concord-new-title">`payload`</span> {#script-providers-payload-last}

```yaml
script-providers:
  daily:
    payload: |
      $done();
```

`url`、`path` 都不给时为 `payload`。

### <span class="concord-new-title">同一 `name` 多处引用</span> {#script-providers-shared}

```yaml
http:
  script:
    - name: clean
cron:
  script:
    - name: clean
```

同一 `script-providers` 项可被多个 `http.script` 与 `cron.script` 项以同一 `name` 引用。

### <span class="concord-new-field">url</span> {#url}

类型：字符串。省略时：取同项的 `path`，再无则取 `payload`。

```yaml
  clean:
    url: https://cdn.test/clean.js
```

`url` 是脚本本体的远程地址，位于 `script-providers` 的某个脚本名之下。

### <span class="concord-new-field">path</span> {#path}

类型：字符串。省略时：取同项的 `payload`（`url` 已给时以 `url` 为准）。

```yaml
  clean:
    path: clean.js
```

`path` 是脚本本体的路径，与 `url`、`payload` 并列在同一脚本名之下。三者的优先顺序见上。

### <span class="concord-new-field">payload</span> {#payload}

类型：字符串。省略时：脚本本体取同项的 `url` 或 `path`。

```yaml
  daily:
    payload: |
      $done();
```

`payload` 是脚本全文，直接写在覆写内，常用 YAML 块标量（`|`）保留换行。

#### <span class="concord-new-title">优先级</span> {#cron-payload-precedence}

```yaml
  daily:
    payload: |
      $done();
```

它是三者中优先级最低的一项。`url`、`path` 都不给时才生效。