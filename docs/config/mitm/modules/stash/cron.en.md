# Scheduled tasks {#cron}

The `cron` section recognizes only the `script` key; the body of a scheduled script is provided by name in the top-level [`script-providers`](script-providers.md#script-providers):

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

## script {#cron-script}

Type: list; each item is a mapping, and when omitted no scheduled scripts are registered. Each item references the same-named script in `script-providers` through `name` and is triggered by a five- or six-field cron expression; list order is declaration order, and each item computes its next run time independently.

### name {#cron-name}

```yaml
    - name: daily
```

Type: string, required. It is the script name and the key in `script-providers`; at runtime the same-named provider's `url`, `path`, or `payload` is read.

### cron {#script-cron}

```yaml
      cron: "0 9 * * *"
```

Type: string, required. The five fields mean minute, hour, day, month, and weekday in order; with six fields, seconds is added at the front. Triggering follows the device's local time; for example `*/5 * * * *` runs every 5 minutes.

Each field may be `*`, `?`, a single value, a comma-separated list, an `a-b` range, or a `/step`. Months may use `jan` through `dec`, weekdays may use `sun` through `sat`, and both `0` and `7` mean Sunday; when both the day and weekday fields are restricted, matching either one triggers a run. When the device sleeps through several trigger times, only one catch-up run occurs after it resumes; if the previous run of the same script has not finished, the current trigger is skipped.

### timeout {#cron-timeout}

```yaml
      timeout: 10
```

Type: number, in seconds, decimals allowed. When omitted, the script default of 5 seconds is used; it limits the duration of one run, with a cap of 3600 seconds (larger values are treated as 3600), and has the same meaning as [`http.script`'s `timeout`](script.md#script-timeout).

### argument {#cron-argument}

```yaml
      argument: "region=${args.region}"
```

Type: string; when omitted, `$argument` does not exist in the script. This is the argument passed to the script, read on the script side through `$argument`; if it contains `${args.<name>}`, it is first expanded according to the [parameter fill rules](arguments.md#args-fill).
