# <span class="concord-new-title">Scheduled tasks</span> <span class="concord-new-badge">✦ New in Concord</span> {#cron}

`cron` has the single key `script`, with script code given by name in top-level [`script-providers`](script-providers.md#script-providers):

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

Type: list of mappings, omitted meaning no scheduled scripts; each item is written like the same-named fields of [`http.script`](script.md#http-script) with the trigger replaced by a `cron` expression, list order being declaration order and items timing independently.

### <span class="concord-new-field">name</span> {#cron-name}

```yaml
    - name: daily
```

Type: string, required; the script name and `script-providers` key, the code coming from the same-named item's `url`, `path` or `payload`.

### <span class="concord-new-field">cron</span> {#script-cron}

```yaml
      cron: "0 9 * * *"
```

Type: string, required; a cron expression for the trigger time, five fields being minute, hour, day, month, weekday, a sixth leading field being seconds, in local time.

Each field may be `*`, a single value, a comma list, an `a-b` range or a `/step`; months may be `jan` to `dec`, weekdays `sun` to `sat` with both `0` and `7` Sunday, and when day and weekday are both restricted either match runs it.

Times missed while the device slept run once on waking; a run is skipped while the previous one is still running.

### <span class="concord-new-field">timeout</span> {#cron-timeout}

```yaml
      timeout: 10
```

Type: number (seconds), decimals allowed, omitted meaning the script default timeout of `5` seconds; the per-run timeout, capped at `3600` seconds with larger values counting as `3600`, as with [`http.script` `timeout`](script.md#script-timeout).

### <span class="concord-new-field">argument</span> {#cron-argument}

```yaml
      argument: "region=${args.region}"
```

Type: string, omitted meaning empty; the argument passed to the script, read as `$argument`, with `${args.<name>}` first substituted per the [fill rules](arguments.md#args-fill).
