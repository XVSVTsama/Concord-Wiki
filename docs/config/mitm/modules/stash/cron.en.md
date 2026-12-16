# <span class="concord-new-title">Scheduled tasks and script management</span> <span class="concord-new-badge">✦ New in Concord</span> {#cron}

`cron` has the single key `script`, each entry a scheduled
script; the script code comes from the top-level
[`script-providers`](#script-providers) by name:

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

## <span class="concord-new-field">Scheduled scripts (script)</span> {#cron-script}

Type: list, each entry a mapping. Omitted: no scheduled scripts.

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

Each entry is written as in
[`http.script`](http.md#http-script), with the trigger
replaced by the [`cron`](#script-cron) expression: `name`
matches the same-named `script-providers` entry, and
`timeout` and `argument` mean the same as in `http.script`.
List order is declaration order; entries are timed
independently.

### <span class="concord-new-field">Script name (name)</span> {#cron-name}

Type: string, required.

```yaml
    - name: daily
```

`name` is the script name and also its `script-providers`
key: the code that runs is the same-named entry's `url`,
`path` or `payload`, below.

### <span class="concord-new-field">Trigger expression (cron)</span> {#script-cron}

Type: string, required.

```yaml
      cron: "0 9 * * *"
```

`cron` is the cron expression for the trigger times: five
fields are minute, hour, day, month and weekday, and with
six fields the first is seconds. Each field may be `*`, a
single value, a comma list, an `a-b` range or a `/step`;
months may be `jan` to `dec`, weekdays `sun` to `sat`, and
weekday `0` and `7` are both Sunday. When both day and
weekday are restricted, either match runs it; times are
local. Times missed while the device sleeps run once on
waking; a run is skipped while the previous one is still
running.

### <span class="concord-new-field">Timeout (timeout)</span> {#cron-timeout}

Type: number (seconds), fractions allowed. Omitted: the script default timeout, `5` seconds.

```yaml
      timeout: 10
```

`timeout` is the per-run timeout in seconds, capped at
`3600` seconds; a larger value counts as `3600`. The meaning
is the same as [`http.script`'s `timeout`](http.md#script-timeout).

### <span class="concord-new-field">Script argument (argument)</span> {#cron-argument}

Type: string. Omitted: empty.

```yaml
      argument: "region=HK"
```

`argument` is the argument handed to the script, read as
`$argument`; an `${args.<name>}` inside it is filled first,
per the [filling rules](arguments.md#args-fill).

## <span class="concord-new-field">Script providers (script-providers)</span> {#script-providers}

`script-providers` gives each script's code by script name.
The key matches the `name` in `http.script` and `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `url` | String | — | The script URL |
| `path` | String | — | The script path |
| `payload` | String | — | The script's full text |

When all three are given, the effective script is the `url`
one; without `url` it is the `path` one; with neither `url`
nor `path` it is `payload`. One `script-providers` entry may
be referenced by several `http.script` and `cron.script`
entries under the same `name`.

### <span class="concord-new-field">Script URL (url)</span> {#url}

Type: string. Omitted: the same entry's `path`, else its `payload`.

```yaml
  clean:
    url: https://cdn.test/clean.js
```

`url` is the remote address of the script code, under a
script name in `script-providers`.

### <span class="concord-new-field">Script path (path)</span> {#path}

Type: string. Omitted: the same entry's `payload` (`url`, when given, takes precedence).

```yaml
  clean:
    path: clean.js
```

`path` is the path of the script code, beside `url` and
`payload` under the same script name; the precedence among
the three is as above.

### <span class="concord-new-field">Script source (payload)</span> {#payload}

Type: string. Omitted: the code is the same entry's `url` or `path`.

```yaml
  daily:
    payload: |
      $done();
```

`payload` is the script's full text, written in the override
itself, commonly as a YAML block scalar (`|`) to keep line
breaks. It is the lowest of the three in precedence: it
takes effect only when neither `url` nor `path` is given.
