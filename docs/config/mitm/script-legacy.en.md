---
description: "Concord MITM scripts: legacy http-request, cron, and network-changed lines."
---

# <span class="concord-new-field">`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`</span> <span class="concord-new-badge">✦ New in Concord</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

`tag` gives the name, and the parameters are the same as in named lines.

### <span class="concord-new-field">HTTP type value</span> {#legacy-http-value}

The HTTP types' value is `pattern`.

### <span class="concord-new-field">cron value</span> {#legacy-cron-value}

The several fields of a `cron` value together form `cronexp`.

### <span class="concord-new-field">event value</span> {#legacy-event-value}

The `event` value is the event name.

### <span class="concord-new-field">network-changed</span> {#legacy-network-changed}

`network-changed` at the start of a line equals the `network-changed` event of the `event` type.

### <span class="concord-new-field">URL pattern case</span> {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

In legacy HTTP lines in modules, the URL pattern is case-insensitive. In the configuration's own legacy lines, the URL pattern is case-sensitive.
