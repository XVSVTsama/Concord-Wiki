---
description: "Concord MITM 脚本：http-request、cron、network-changed 旧式行。"
---

# <span class="concord-new-field">`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

`tag` 给出名称，参数与命名行相同。

### <span class="concord-new-field">HTTP 类的值</span> {#legacy-http-value}

HTTP 类的值是 `pattern`。

### <span class="concord-new-field">cron 的值</span> {#legacy-cron-value}

`cron` 的多段值共同构成 `cronexp`。

### <span class="concord-new-field">event 的值</span> {#legacy-event-value}

`event` 的值是事件名。

### <span class="concord-new-field">network-changed</span> {#legacy-network-changed}

行首 `network-changed` 等同 `event` 类的 `network-changed` 事件。

### <span class="concord-new-field">URL 正则大小写</span> {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

模块中的旧式 HTTP 行，URL 正则不区分大小写。配置自身的旧式行，URL 正则区分大小写。
