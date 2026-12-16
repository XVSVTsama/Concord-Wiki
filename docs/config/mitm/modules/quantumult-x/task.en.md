# <span class="concord-new-title">Tasks</span> <span class="concord-new-badge">✦ New in Concord</span> {#task}

A task runs a script on a schedule, when the network changes, or
manually. Three line forms:

```text
<cron expression> <script>[,parameters…]
event-network <script>[,parameters…]
event-interaction <script>[,parameters…]
```

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

| Form | When it runs |
|---|---|
| cron | On the cron schedule |
| `event-network` | When the network changes |
| `event-interaction` | Manually |

A cron task line has a five- or six-field expression whose fields
consist only of letters, digits, and `*?/,-#`; the script contains
`.js` or `://`.

Parameters after the script are comma-separated `name=value` pairs:

| Parameter | Values | Default |
|---|---|---|
| `tag` | Name | Script file name |
| `enabled` | `false` / other | Enabled |

- `tag` is the task's display name.
- With `enabled` set to `false`, the task is disabled; other
  values correspond to the enabled state.

A task's run timeout is 60 seconds.
