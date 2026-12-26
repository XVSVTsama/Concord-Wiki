---
description: "Concord MITM 脚本：type 的 http-request、http-response、rule、dns、cron、event 与 generic。"
---

# type {#type}

`type` 决定脚本在什么时机被触发、能读取哪些对象以及需要怎样回答。不写或留空时按 `generic` 处理，类型取值不区分大小写。

### http-request {#type-http-request}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

在请求发往上游之前运行。列表里第一条同时满足 `pattern` 与头部条件的规则会被执行，其余不再运行。`requires-body=true` 时先等到完整请求正文，否则请求头到达就开始执行。脚本可用 `$done` 修改 URL、请求头以及已读取的请求正文，也可以直接返回响应或中止请求；本次请求通过 `$request` 访问。

### http-response {#type-http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

在收到上游响应之后、把响应交给客户端之前运行，同样只执行第一条 URL 和头部条件都命中的规则。`requires-body=true` 时等待完整响应正文；否则响应头到达即可运行。脚本可通过 `$done` 修改状态码、响应头和已读取的正文，或中止响应；此时既能取得原始请求 `$request`（不带正文），也能取得 `$response`。

### rule {#type-rule}

```text
pick = type=rule,script-path=pick.js
```

当某条 `SCRIPT,pick,DIRECT` 规则引用该脚本时运行，由脚本判断规则是否命中。脚本读取连接信息对象 `$request`，字段说明见[运行时 API](runtime-request-response.md#request-response)，并通过 `$done({matched: true})` 或 `$done({matched: false})` 给出布尔结论。

### dns {#type-dns}

```text
resolve = type=dns,script-path=resolve.js
```

当 `hosts` 条目用 `script:resolve` 为某个域名指定该脚本时运行，由脚本给出解析答案。待解析域名放在 `$domain` 中；脚本返回 `$done({address: "1.2.3.4"})` 这类对象，可用的结果字段见[运行时 API](runtime-done.md#done)。

### cron {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

按 `cronexp` 表达式在设备本地时间定时触发。

#### 休眠错过时刻 {#type-cron-sleep}

设备休眠期间错过了多次触发时刻，恢复后也只补跑一次。

#### 上一次未跑完 {#type-cron-overlap}

如果上一次运行尚未结束，本次触发会被直接跳过。

#### $cronexp {#type-cron-cronexp}

脚本可通过 `$cronexp` 读取该行写下的原始 cron 表达式。

#### $done {#type-cron-done}

手动运行此类脚本时，`$done` 传入的值会作为运行结果显示。

### event {#type-event}

当 `event-name` 指定的事件触发时运行，脚本中的 `$event.name` 保存当前事件名称。

#### network-changed {#event-network-changed}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

网络状态发生变化时触发。

#### engine-started {#event-engine-started}

```text
net = type=event,event-name=engine-started,script-path=net.js
```

内核引擎完成启动时触发。

#### profile-reloaded {#event-profile-reloaded}

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

配置被重新加载并应用后触发。

### generic {#type-generic}

```text
clean = type=generic,script-path=clean.js
```

通过名称手动执行时运行；`cron` 和 `event` 类型的脚本同样支持手动运行。

#### $trigger {#type-generic-trigger}

手动触发运行时，`$trigger` 的值为字符串 `"button"`。

#### $event.name {#type-generic-event-name}

手动运行 `event` 脚本时，`$event.name` 取值为 `"manually"`。
