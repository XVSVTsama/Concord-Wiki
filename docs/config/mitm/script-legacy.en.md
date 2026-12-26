---
description: "Concord MITM scripts: legacy http-request, cron, and network-changed lines."
---

# `http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true` {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

This legacy form uses `tag` to provide the script name; the other parameters are the same as in named lines with `type=`.

### HTTP type value {#legacy-http-value}

For `http-request` and `http-response`, the first field after the type name is `pattern`.

### cron value {#legacy-cron-value}

The multiple space-separated fields after `cron` are joined into `cronexp`.

### event value {#legacy-event-value}

The field after `event` is used as the event name.

### network-changed {#legacy-network-changed}

A legacy line beginning with `network-changed` is equivalent to an `event` script listening for the `network-changed` event.

### URL pattern case {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

Legacy HTTP script lines in modules automatically get case-insensitive handling for the URL pattern at compile time; legacy lines written directly in the configuration's `mitm.script` remain case-sensitive.
