---
description: "Concord MITM 脚本参数：cronexp、event-name 与 tag。"
---

# <span class="concord-new-title">cronexp / event-name / tag</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">cronexp</span> {#cronexp}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0 0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0,30 9-17 * * mon-fri",script-path=daily.js
daily = type=cron,cronexp="*/15 * * * *",script-path=daily.js
daily = type=cron,cronexp="0 9 ? * mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * jan mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 0",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 7",script-path=daily.js
daily = type=cron,cronexp="0 9 1 * mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

`cron` 类脚本的运行时刻表达式，必填。五段：分 时 日 月 周。六段时首段为秒。`*`、`?`、单值、逗号列表、`a-b` 范围、`/步长`。月可写 `jan` 至 `dec`，周可写 `sun` 至 `sat`；周的 `0` 与 `7` 都是周日。日与周都限定时，任一命中即运行。运行时刻按设备本地时间。

## <span class="concord-new-field">event-name</span> {#event-name}

`event` 类脚本运行的事件名，必填。`network-changed`、`engine-started`、`profile-reloaded`

## <span class="concord-new-field">tag</span> {#tag}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

旧式行的名称。

### <span class="concord-new-field">命名行</span> {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### <span class="concord-new-field">旧式行不写 tag</span> {#tag-legacy-omitted}

不写时，名称为脚本文件名或类型后的值，见下。HTTP 类、`cron`、`event` 以脚本文件名作名称；`generic`、`rule`、`dns` 以类型后的值作名称，值也没有时用文件名。

#### <span class="concord-new-field">http-request</span> {#tag-legacy-http-request}

#### <span class="concord-new-field">http-response</span> {#tag-legacy-http-response}

#### <span class="concord-new-field">cron</span> {#tag-legacy-cron}

#### <span class="concord-new-field">event</span> {#tag-legacy-event}

#### <span class="concord-new-field">generic</span> {#tag-legacy-generic}

#### <span class="concord-new-field">rule</span> {#tag-legacy-rule}

#### <span class="concord-new-field">dns</span> {#tag-legacy-dns}
