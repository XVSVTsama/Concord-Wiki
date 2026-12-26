
# Tasks {#task}

Quantumult X uses task lines to configure automatic triggering of scripts: write a cron expression or event trigger word at the start of the line, followed by the script path and optional parameters. Task scripts ultimately enter `mitm.script`.

```text
<cron 表达式> <脚本>[,参数…]
event-network <脚本>[,参数…]
event-interaction <脚本>[,参数…]
```

### Script {#script}

The script path is the text before the first comma: it can be a remote URL or a relative path in a module attachment; everything after the first comma is treated as parameters.

### Parameters {#parameters}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

Text after the script is split into parameters by commas, usually written as `name=value`; parameter names are case-insensitive and processed in the order they appear. Only `tag`, `enabled`, and `require-devices` have an actual effect; other names (for example `img-url`) are ignored; a fragment without an equals sign is taken as the value of the previous parameter name. When the parameter name is written as `require-devices`, the whole line is not adopted.

### `mitm.script` {#task-target}

Task scripts enter `mitm.script`, and the run timeout is fixed at 60 seconds (Quantumult X itself sets no time limit; Concord's longest task limit is used here).

## `cron` {#cron}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

### Five-field expression {#cron-five}

```text
<分> <时> <日> <月> <周> <脚本>
```

The five cron fields represent minute, hour, day, month, and weekday in order, with the script path written last.

### Six-field expression {#cron-six}

```text
<秒> <分> <时> <日> <月> <周> <脚本>
```

A six-field cron expression has an extra seconds field at the front, in the order second, minute, hour, day, month, weekday, followed by the script.

### Field characters {#cron-chars}

In a valid expression, each field consists only of letters, digits, and `*`, `?`, `/`, `,`, `-`; `#` is not accepted by the cron parser.

### Field forms {#cron-forms}

Each field may be written as `*` or `?`, a single value, a comma-separated list, or an `a-b` range; a step is written with `/` after a range, single value, `*`, or `?`.

### Month and weekday names {#cron-names}

```text
0 9 * jan * https://cdn.test/daily.js
0 9 * * mon-fri https://cdn.test/weekday.js
```

The month field accepts the abbreviations `jan` to `dec`, and the weekday field accepts `sun` to `sat`; names are compared case-insensitively.

### Weekday `0` and `7` {#cron-sunday}

In the weekday field, both `0` and `7` represent Sunday.

### Script form {#cron-script}

The script field in a cron line must contain `.js` or `://`; otherwise the line is not recognized as a task line.

### When omitted {#cron-omitted}

Both the expression and the script must be given; there is no default run time; if either is missing, the line cannot be recognized as a cron task.

### `cron` kind {#cron-kind}

It is read as a cron-kind task in `mitm.script` and runs on schedule according to the device's local time.

### Day and weekday both limited {#cron-day-weekday}

When both the day field and the weekday field are limited to specific values, it runs at that time as long as either condition is met.

### While the device is asleep {#cron-sleep}

Scheduling is checked against wall-clock time; if the device sleeps through multiple scheduled times, it runs only once after resuming, not once for each missed time.

### When the previous run has not finished {#cron-overlap}

When the previous run of the same task has not finished, the current occurrence is skipped and recorded in the log as still running.

### `$cronexp` {#cron-cronexp}

The `$cronexp` received by the script is this line's cron expression split on whitespace and rejoined with single spaces; consecutive spaces and tabs collapse to one space.

### Manual runs {#cron-manual}

Cron tasks can also be run from the manual entry by task name.

## `event-network` {#event-network}

```text
event-network https://cdn.test/on-network.js, tag=Network
```

### Line start {#event-network-head}

The trigger word `event-network` at the start of the line is case-insensitive.

### When omitted {#event-network-omitted}

The script after the trigger word must be given; this line has no other expression that can be omitted.

### `event` kind {#event-network-kind}

It becomes an event-kind task in `mitm.script`, with the event name fixed to `network-changed`.

### On a network change {#event-network-run}

It runs when the network changes; `$event.name` in the script is the event name.

### Manual runs {#event-network-manual}

These tasks can also be run manually; on a manual trigger, `$event.name` is `manually`.

## `event-interaction` {#event-interaction}

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

### Line start {#event-interaction-head}

The trigger word `event-interaction` at the start of the line is likewise case-insensitive.

### When omitted {#event-interaction-omitted}

This line likewise requires a script.

### `generic` kind {#event-interaction-kind}

It is read as a generic-kind task in `mitm.script` and runs only when triggered manually.

### Manual runs {#event-interaction-run}

It runs when invoked from the manual entry by task name; the script receives `$trigger` as `button`.

### Task name {#event-interaction-name}

The task name is specified by the `tag` parameter; when `tag` is not written, the file-name part of the script path is used.

## `tag` {#tag}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### Value {#tag-value}

The text after `tag=` up to the next comma is the task display name; the value may itself contain `=`.

### Default {#tag-default}

When `tag` is not written, the script file name is used: first strip `?` or `#` and everything after it from the path, then take the last segment.

### Use of the name {#tag-use}

The task name is used for display in the interface and is also the basis for looking up a task by name during manual runs; when the same name corresponds to multiple tasks, manual runs fail because the name is not unique.

### Written empty {#tag-empty}

An empty `tag=` does not change the current name; only when there is no other non-empty `tag` does the name remain the script file name.

### Written several times {#tag-repeated}

When `tag` is written several times on the same line, the last non-empty value wins.

### Parameter-name case {#tag-case}

The parameter name `tag` is case-insensitive; `TAG=` is equivalent to `tag=`.

## `enabled` {#enabled}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

### `false` {#enabled-false}

When the value is written as `false` (case-insensitive), this line is disabled; other values do not change the enabled state.

### Default {#enabled-default}

When `enabled` is not written, the task is enabled by default.

### When disabled {#enabled-disabled}

With `enabled=false`, the task remains disabled and is not added to the run list of `mitm.script`.

### Position relative to `tag` {#enabled-position}

```text
0 9 * * * https://cdn.test/daily.js, enabled=false, tag=Daily
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

Parameters are processed in the order they appear; `enabled` has the same effect whether written before or after `tag`.

### Parameter-name case {#enabled-case}

The parameter name `enabled` is case-insensitive; `ENABLED=` is equivalent to `enabled=`.
