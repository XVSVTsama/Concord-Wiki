---
description: "Concord MITM 脚本：http-request、cron、network-changed 旧式行。"
---

# `http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true` {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

这类旧式写法用 `tag` 提供脚本名称，其余参数与带 `type=` 的命名行一致。

### HTTP 类的值 {#legacy-http-value}

对 `http-request` 和 `http-response` 而言，类型名后的第一个字段就是 `pattern`。

### cron 的值 {#legacy-cron-value}

`cron` 后面用空格分开的多个字段会合并成 `cronexp`。

### event 的值 {#legacy-event-value}

`event` 后面的字段用作事件名称。

### network-changed {#legacy-network-changed}

以 `network-changed` 开头的旧式行等价于 `event` 脚本并监听 `network-changed` 事件。

### URL 正则大小写 {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

写在模块里的旧式 HTTP 脚本行在编译时会自动为 URL 正则加上不区分大小写的处理；直接写在配置 `mitm.script` 中的旧式行则保持区分大小写。
