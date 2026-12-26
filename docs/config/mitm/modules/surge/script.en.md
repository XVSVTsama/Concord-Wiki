# Scripts {#script}

Each line of `[Script]` corresponds to one JavaScript script definition; its trigger source may be an HTTP request or response, a rule match, a DNS query, a system event, a scheduled task, or manual execution.

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
pick = type=rule,script-path=pick.js
resolve = type=dns,script-path=resolve.js
```

Declarations take the form `name = key=value,...`, with multiple parameters separated by commas. `script-path` cannot be omitted: if the value is an HTTP(S) URL, it is downloaded and cached as a remote script; otherwise it must correspond to an attachment key in this module's `attachments`, and when the attachment is missing the entire script line is discarded.

## Script types {#types}

| `type` | Trigger | Required parameters |
| --- | --- | --- |
| `http-request` | Before the request is forwarded upstream | `pattern` |
| `http-response` | Before the response is returned to the client | `pattern` |
| `rule` | Called by reference from a `SCRIPT` rule | none |
| `dns` | Called by `script:<name>` in `[Host]` | none |
| `event` | When a specific system event occurs | `event-name` |
| `cron` | Runs on a schedule according to a time expression | `cronexp` |
| `generic` | Manual trigger, shortcut or panel invocation | none |

## Common parameters {#parameters}

- `pattern`: the regular expression an HTTP script uses to match the request URL. At most one matching request script and one matching response script run per request.
- `requires-body=true`: buffers the complete request or response body first so that the script can read and rewrite it.
- `max-size=<bytes>`: sets an upper size limit for a body for which `requires-body` is enabled.
- `timeout=<seconds>`: the maximum time limit for the script to run; defaults to 5 seconds.
- `argument=<text>` / `argument-json=<JSON>`: passes the content to the script as `$argument`.
- `binary-body-mode=true`: passes `body` to the script in binary form; `full-header-mode=true`: passes `headers` to the script as an array of entries.
- `enable=false` / `enabled=false`: disables the line so the corresponding script is not executed.

HTTP scripts buffer the entire body when `requires-body` is enabled. For `event` scripts, `event-name` supports only the three values `network-changed`, `engine-started` and `profile-reloaded`; names such as `notification` are refused. In addition, `script-update-interval`, `engine` and `debug` are not parsed, and writing them has no effect.
