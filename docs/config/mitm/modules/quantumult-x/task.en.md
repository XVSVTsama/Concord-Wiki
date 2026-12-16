# <span class="concord-new-title">Tasks</span> <span class="concord-new-badge">✦ New in Concord</span> {#task}

A task runs a script on a schedule, when the network changes, or manually. Three line forms:

```text
<cron expression> <script>[,parameters…]
event-network <script>[,parameters…]
event-interaction <script>[,parameters…]
```

### <span class="concord-new-title">Script</span> {#script}

The script is a remote URL or a relative path (a module attachment). It is taken as the part before the first comma.

### <span class="concord-new-title">Parameters</span> {#parameters}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

Parameters after the script are comma-separated `name=value` pairs. Parameter names are case-insensitive and are judged in the order they appear.

### <span class="concord-new-title">`mitm.script`</span> {#task-target}

Tasks land in `mitm.script`. The run timeout is 60 seconds.

## <span class="concord-new-title">`cron`</span> {#cron}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

### <span class="concord-new-title">Five-field expression</span> {#cron-five}

```text
<minute> <hour> <day> <month> <weekday> <script>
```

A five-field cron expression stands at the start of the line, then the script. The five fields are minute, hour, day, month, weekday.

### <span class="concord-new-title">Six-field expression</span> {#cron-six}

```text
<second> <minute> <hour> <day> <month> <weekday> <script>
```

With six fields, the first field is seconds. The script follows.

### <span class="concord-new-title">Field characters</span> {#cron-chars}

Fields consist only of letters, digits, and `*?/,-#`.

### <span class="concord-new-title">Field forms</span> {#cron-forms}

A field may be:

- `*`
- `?`
- a single value
- a comma list
- an `a-b` range
- a `/step`

### <span class="concord-new-title">Month and weekday names</span> {#cron-names}

```text
0 9 * jan * https://cdn.test/daily.js
0 9 * * mon-fri https://cdn.test/weekday.js
```

Months may be written `jan` to `dec`. Weekdays may be written `sun` to `sat`.

### <span class="concord-new-title">Weekday `0` and `7`</span> {#cron-sunday}

Weekday `0` and `7` are both Sunday.

### <span class="concord-new-title">Script form</span> {#cron-script}

The script contains `.js` or `://`.

### <span class="concord-new-title">When omitted</span> {#cron-omitted}

The expression and the script are required. There is no default time.

### <span class="concord-new-title">`cron` kind</span> {#cron-kind}

It lands in the `cron` kind of `mitm.script`. It runs on schedule in the device's local time.

### <span class="concord-new-title">Day and weekday both limited</span> {#cron-day-weekday}

When both day and weekday are limited, a match on either runs it.

### <span class="concord-new-title">While the device slept</span> {#cron-sleep}

If the device slept through several times, it runs once on waking.

### <span class="concord-new-title">Previous run unfinished</span> {#cron-overlap}

If the previous run has not finished, this one is skipped.

### <span class="concord-new-title">`$cronexp`</span> {#cron-cronexp}

In the script, `$cronexp` is this line's cron expression as written.

### <span class="concord-new-title">Manual runs</span> {#cron-manual}

Tasks of this kind can also be run manually.

## <span class="concord-new-title">`event-network`</span> {#event-network}

```text
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">Line start</span> {#event-network-head}

The literal `event-network` stands at the start of the line, case-insensitively. The script follows.

### <span class="concord-new-title">When omitted</span> {#event-network-omitted}

The script is required.

### <span class="concord-new-title">`event` kind</span> {#event-network-kind}

It lands in the `event` kind of `mitm.script`. The event is `network-changed`.

### <span class="concord-new-title">On a network change</span> {#event-network-run}

It runs when the network changes. `$event.name` in the script is the event name.

### <span class="concord-new-title">Manual runs</span> {#event-network-manual}

Tasks of this kind can also be run manually. On a manual run, `$event.name` is `"manually"`.

## <span class="concord-new-title">`event-interaction`</span> {#event-interaction}

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

### <span class="concord-new-title">Line start</span> {#event-interaction-head}

The literal `event-interaction` stands at the start of the line, case-insensitively. The script follows.

### <span class="concord-new-title">When omitted</span> {#event-interaction-omitted}

The script is required.

### <span class="concord-new-title">`generic` kind</span> {#event-interaction-kind}

It lands in the `generic` kind of `mitm.script`.

### <span class="concord-new-title">Manual runs</span> {#event-interaction-run}

It runs when run manually by task name. On a manual run, `$trigger` is `"button"`.

### <span class="concord-new-title">Task name</span> {#event-interaction-name}

The task name comes from the `tag` parameter. Without one, it is the script file name.

## <span class="concord-new-title">`tag`</span> {#tag}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Value</span> {#tag-value}

The value is the task's display name, the text after `tag=` up to the next comma. The value may contain `=`.

### <span class="concord-new-title">Default</span> {#tag-default}

The default is the script file name, the file-name part of the script path. Anything after `?` or `#` in the path does not count into the name.

### <span class="concord-new-title">Use of the name</span> {#tag-use}

`tag` is the task's name in lists and for manual runs.

### <span class="concord-new-title">Written empty</span> {#tag-empty}

An empty `tag` leaves the name as the script file name.

### <span class="concord-new-title">Written several times</span> {#tag-repeated}

Written several times, the last non-empty value counts.

### <span class="concord-new-title">Parameter-name case</span> {#tag-case}

Parameter names are case-insensitive.

## <span class="concord-new-title">`enabled`</span> {#enabled}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

### <span class="concord-new-title">`false`</span> {#enabled-false}

`false` is case-insensitive and disables. Other values correspond to the enabled state.

### <span class="concord-new-title">Default</span> {#enabled-default}

The default is enabled.

### <span class="concord-new-title">When disabled</span> {#enabled-disabled}

With `enabled=false` the line's task is disabled. It does not enter the run list of `mitm.script`.

### <span class="concord-new-title">Position relative to `tag`</span> {#enabled-position}

```text
0 9 * * * https://cdn.test/daily.js, enabled=false, tag=Daily
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

Parameters are judged in the order they appear. This parameter acts the same before or after `tag`.

### <span class="concord-new-title">Parameter-name case</span> {#enabled-case}

Parameter names are case-insensitive.
