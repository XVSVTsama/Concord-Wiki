---
description: "Concord MITM 脚本：type 的 http-request、http-response、rule、dns、cron、event 与 generic。"
---

# <span class="concord-new-field">type</span> <span class="concord-new-badge">✦ Concord 新增</span> {#type}

`type` 决定脚本何时运行、拿到什么、以什么回答。不写或写空为 `generic`，取值不区分大小写。

### <span class="concord-new-field">http-request</span> {#type-http-request}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

请求发出前运行。`pattern` 与头部条件都命中的第一条运行，其余不运行。`requires-body=true` 时等待完整请求体；`false` 时在请求头到达时运行。`$done` 的结果可改 URL、请求头与（读过时）请求体，也可直接给出响应或中止请求。脚本中 `$request` 为该请求。

### <span class="concord-new-field">http-response</span> {#type-http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

响应返回后、交给客户端前运行。`pattern` 与头部条件都命中的第一条运行。`requires-body=true` 时等待完整响应体；`false` 时在响应头到达时运行。`$done` 的结果可改状态码、响应头与（读过时）响应体，也可中止响应。脚本中同时有 `$request`（原请求，无正文）与 `$response`。

### <span class="concord-new-field">rule</span> {#type-rule}

```text
pick = type=rule,script-path=pick.js
```

规则 `SCRIPT,pick,DIRECT` 引用时运行，回答该规则是否命中。`$request` 是连接信息对象，字段见[运行时 API](runtime-request-response.md#request-response)。以 `$done({matched: true})` 或 `$done({matched: false})` 回答。

### <span class="concord-new-field">dns</span> {#type-dns}

```text
resolve = type=dns,script-path=resolve.js
```

`hosts` 条目以 `script:resolve` 引用该域名时运行，回答该域名的解析。`$domain` 是待解析的域名。以 `$done({address: "1.2.3.4"})` 一类对象回答，形式见[运行时 API](runtime-done.md#done)。

### <span class="concord-new-field">cron</span> {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

按 `cronexp` 在本地时间定时运行。

#### <span class="concord-new-field">休眠错过时刻</span> {#type-cron-sleep}

设备休眠错过多个时刻时，醒来只补跑一次。

#### <span class="concord-new-field">上一次未跑完</span> {#type-cron-overlap}

上一次还没跑完时，本次跳过。

#### <span class="concord-new-field">$cronexp</span> {#type-cron-cronexp}

`$cronexp` 是该行的 cron 表达式原文。

#### <span class="concord-new-field">$done</span> {#type-cron-done}

`$done` 的值在手动运行时展示。

### <span class="concord-new-field">event</span> {#type-event}

`event-name` 指定的事件发生时运行。`$event.name` 是事件名。

#### <span class="concord-new-field">network-changed</span> {#event-network-changed}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

网络变化。

#### <span class="concord-new-field">engine-started</span> {#event-engine-started}

```text
net = type=event,event-name=engine-started,script-path=net.js
```

引擎启动。

#### <span class="concord-new-field">profile-reloaded</span> {#event-profile-reloaded}

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

配置重载。

### <span class="concord-new-field">generic</span> {#type-generic}

```text
clean = type=generic,script-path=clean.js
```

以名称手动运行时运行。`cron` 与 `event` 脚本也可手动运行。

#### <span class="concord-new-field">$trigger</span> {#type-generic-trigger}

手动运行时 `$trigger` 为 `"button"`。

#### <span class="concord-new-field">$event.name</span> {#type-generic-event-name}

手动运行 `event` 脚本时，`$event.name` 为 `"manually"`。
