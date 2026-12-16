# <span class="concord-new-title">Tasks</span> <span class="concord-new-badge">✦ New in Concord</span> {#task}

A task runs a script on a schedule, when the network changes, or
manually. Three line forms:

```text
<cron expression> <script>[,parameters…]
event-network <script>[,parameters…]
event-interaction <script>[,parameters…]
```

The script is a remote URL or a relative path (a module
attachment), taken as the part before the first comma. Parameters
after the script are comma-separated `name=value` pairs; parameter
names are case-insensitive and are judged in the order they
appear. Tasks land in `mitm.script`, with a run timeout of 60
seconds.

| Form | When it runs | Lands in |
|---|---|---|
| cron | On the cron schedule | The `cron` kind of `mitm.script` |
| `event-network` | When the network changes | The `event` kind of `mitm.script` |
| `event-interaction` | Manually | The `generic` kind of `mitm.script` |

| Parameter | Values | Default |
|---|---|---|
| `tag` | Name | Script file name |
| `enabled` | `false` / other | Enabled |

## <span class="concord-new-title">Scheduled by cron expression (cron)</span> {#cron}

Values: a five- or six-field cron expression at the start of the line, then the script. Five fields are minute, hour, day, month, weekday; with six, the first field is seconds. Fields consist only of letters, digits, and `*?/,-#`, and may be `*`, `?`, a single value, a comma list, an `a-b` range, or a `/step`; months may be written `jan` to `dec`, weekdays `sun` to `sat`, and weekday `0` and `7` are both Sunday. The script contains `.js` or `://`. When omitted: the expression and the script are required; there is no default time.

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

Lands in the `cron` kind of `mitm.script` and runs on schedule
in the device's local time; when both day and weekday are
limited, a match on either runs it. If the device slept through
several times, it runs once on waking; if the previous run has
not finished, this one is skipped. In the script, `$cronexp` is
this line's cron expression as written. Tasks of this kind can
also be run manually.

## <span class="concord-new-title">Triggered by network change (event-network)</span> {#event-network}

Values: the literal `event-network` at the start of the line (case-insensitive), then the script. When omitted: the script is required.

```text
event-network https://cdn.test/on-network.js, tag=Network
```

Lands in the `event` kind of `mitm.script`, with the
`network-changed` event: it runs when the network changes, and
`$event.name` in the script is the event name. Tasks of this
kind can also be run manually, with `$event.name` then
`"manually"`.

## <span class="concord-new-title">Triggered manually (event-interaction)</span> {#event-interaction}

Values: the literal `event-interaction` at the start of the line (case-insensitive), then the script. When omitted: the script is required.

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

Lands in the `generic` kind of `mitm.script`: it runs when run
manually by task name, with `$trigger` then `"button"`. The task
name comes from the `tag` parameter, or the script file name
when none is given.

## <span class="concord-new-title">Task name (tag)</span> {#tag}

Values: the task's display name, the text after `tag=` up to the next comma; the value may contain `=`. Default: the script file name, the file-name part of the script path; anything after `?` or `#` in the path does not count into the name.

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

`tag` is the task's name in lists and for manual runs. An empty
`tag` leaves the name as the script file name; written several
times, the last non-empty value counts. Parameter names are
case-insensitive.

## <span class="concord-new-title">Enabled state (enabled)</span> {#enabled}

Values: `false` (case-insensitive) disables; other values correspond to the enabled state. Default: enabled.

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

With `enabled=false` the line's task is disabled and does not
enter the run list of `mitm.script`. Parameters are judged in
the order they appear, and this parameter acts the same before
or after `tag`. Parameter names are case-insensitive.
