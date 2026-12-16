# <span class="concord-new-title">Scheduled tasks</span> <span class="concord-new-badge">✦ New in Concord</span> {#cron}

`cron` has the single key `script`, each entry a scheduled
script; the script code comes from the top-level
[`script-providers`](script-providers.md#script-providers) by name:

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
      timeout: 10
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

## <span class="concord-new-field">script</span> {#cron-script}

Type: list, each entry a mapping. Omitted: no scheduled scripts.

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

Each entry is written as in [`http.script`](script.md#http-script), with the trigger replaced by the [`cron`](#script-cron) expression.

### <span class="concord-new-title">`name` correspondence</span> {#cron-script-name-match}

```yaml
cron:
  script:
    - name: daily
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

### <span class="concord-new-title">`timeout`, `argument`</span> {#cron-script-shared-fields}

```yaml
      timeout: 10
      argument: "region=HK"
```

`timeout` and `argument` mean the same as in `http.script`.

### <span class="concord-new-title">List order</span> {#cron-script-order}

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
    - name: weekly
      cron: "0 9 * * 1"
```

List order is declaration order. Entries are timed independently.

### <span class="concord-new-field">name</span> {#cron-name}

Type: string, required.

```yaml
    - name: daily
```

`name` is the script name and also its `script-providers` key.

#### <span class="concord-new-title">Source of the code</span> {#cron-name-source}

```yaml
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

The code that runs is the same-named entry's `url`, `path` or `payload`, below.

### <span class="concord-new-field">cron</span> {#script-cron}

Type: string, required.

```yaml
      cron: "0 9 * * *"
```

`cron` is the cron expression for the trigger times.

#### <span class="concord-new-title">Five fields</span> {#cron-five-fields}

```yaml
      cron: "0 9 * * *"
```

Five fields are minute, hour, day, month and weekday.

#### <span class="concord-new-title">Six fields</span> {#cron-six-fields}

```yaml
      cron: "0 0 9 * * *"
```

With six fields the first is seconds.

#### <span class="concord-new-title">Forms of each field</span> {#cron-field-forms}

```yaml
      cron: "*/15 9-17 * * 1,3,5"
```

Each field may be:

- `*`
- a single value
- a comma list
- an `a-b` range
- a `/step`

#### <span class="concord-new-title">`jan` to `dec`</span> {#cron-month-names}

```yaml
      cron: "0 9 * jan *"
```

Months may be `jan` to `dec`.

#### <span class="concord-new-title">`sun` to `sat`</span> {#cron-weekday-names}

```yaml
      cron: "0 9 * * mon"
```

Weekdays may be `sun` to `sat`. Weekday `0` and `7` are both Sunday.

#### <span class="concord-new-title">Day and weekday both restricted</span> {#cron-day-weekday}

```yaml
      cron: "0 9 1 * mon"
```

When both day and weekday are restricted, either match runs it. Times are local.

#### <span class="concord-new-title">Missed while asleep</span> {#cron-sleep-missed}

```yaml
      cron: "0 9 * * *"
```

Times missed while the device sleeps run once on waking.

#### <span class="concord-new-title">Previous run still running</span> {#cron-still-running}

```yaml
      cron: "*/5 * * * *"
```

A run is skipped while the previous one is still running.

### <span class="concord-new-field">timeout</span> {#cron-timeout}

Type: number (seconds), fractions allowed. Omitted: the script default timeout, `5` seconds.

```yaml
      timeout: 10
```

`timeout` is the per-run timeout in seconds, capped at `3600` seconds.

#### <span class="concord-new-title">`timeout: 7200`</span> {#cron-timeout-cap}

```yaml
      timeout: 7200
```

A larger value counts as `3600`. The meaning is the same as [`http.script`'s `timeout`](script.md#script-timeout).

### <span class="concord-new-field">argument</span> {#cron-argument}

Type: string. Omitted: empty.

```yaml
      argument: "region=HK"
```

`argument` is the argument handed to the script, read as `$argument`.

#### <span class="concord-new-title">`${args.region}`</span> {#cron-argument-fill}

```yaml
      argument: "region=${args.region}"
```

An `${args.<name>}` inside it is filled first, per the [filling rules](arguments.md#args-fill).
