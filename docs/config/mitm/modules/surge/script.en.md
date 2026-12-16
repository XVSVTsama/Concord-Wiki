# <span class="concord-new-title">`[Script]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

The syntax is that of [Scripts](../../script.md).

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Types:

| Type | Notes |
|---|---|
| `http-request`, `http-response` | Before the request is sent or after the response returns, when `pattern` matches |
| `cron` | Runs on the `cronexp` schedule |
| `event` | Runs when an event happens |
| `generic` | Run manually by the host |
| `rule` | Answers whether it matches when referenced by a `SCRIPT` rule |
| `dns` | Answers resolution when referenced by `[Host]`'s `script:` |

`event` values are `network-changed`, `engine-started`, and
`profile-reloaded`. With `enable=false` or `enabled=false`, the
script does not run.

A `script-path` written as a URL is fetched in the background;
written as a relative path, the script file is the corresponding
file in `attachments`.
