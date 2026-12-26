---
description: "Concord MITM 脚本参数：cronexp、event-name 与 tag。"
---

# 定时与标识

## cronexp {#cronexp}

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

`cron` 脚本的触发时间表达式，必填。标准写法为五段，依次是分、时、日、月、周；写成六段时第一段表示秒。每段支持 `*`、`?`、单个值、逗号列表、`a-b` 范围和 `/步长`。月份可用 `jan` 到 `dec` 的英文缩写，星期可用 `sun` 到 `sat`，其中 `0` 和 `7` 都代表星期日。当“日”和“周”都指定了非通配条件时，两者任一匹配就会触发。所有时间均按设备本地时区计算。

## event-name {#event-name}

`event` 脚本必须指定 `event-name`，可用事件包括 `network-changed`、`engine-started` 和 `profile-reloaded`。

## tag {#tag}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

旧式脚本行用 `tag` 指定脚本名称。

### 命名行 {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### 旧式行不写 tag {#tag-legacy-omitted}

省略 `tag` 时，名称按脚本类型决定：HTTP 类、`cron` 和 `event` 直接取脚本文件名；`generic`、`rule`、`dns` 取类型关键字后面的那个值，若没有这个值则同样回退到脚本文件名。

#### http-request {#tag-legacy-http-request}

#### http-response {#tag-legacy-http-response}

#### cron {#tag-legacy-cron}

#### event {#tag-legacy-event}

#### generic {#tag-legacy-generic}

#### rule {#tag-legacy-rule}

#### dns {#tag-legacy-dns}
