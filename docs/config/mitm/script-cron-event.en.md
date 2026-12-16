---
description: "Concord MITM script parameters: cronexp, event-name, and tag."
---

# <span class="concord-new-title">cronexp / event-name / tag</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">cronexp</span> {#cronexp}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0 0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0,30 9-17 * * mon-fri",script-path=daily.js
daily = type=cron,cronexp="*/15 * * * *",script-path=daily.js
daily = type=cron,cronexp="0 9 ? * mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * jan mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 0",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 7",script-path=daily.js
daily = type=cron,cronexp="0 9 1 * mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

The run-time expression for `cron` scripts, required. Five fields: minute hour day month weekday. With six fields, the first is seconds. `*`, `?`, a single value, a comma list, an `a-b` range, a `/step`. Months may be `jan` to `dec`, weekdays `sun` to `sat`; weekday `0` and `7` are both Sunday. When both day and weekday are restricted, either one matching fires. Run times follow the device's local time.

## <span class="concord-new-field">event-name</span> {#event-name}

The event name an `event` script runs on, required. `network-changed`, `engine-started`, `profile-reloaded`

## <span class="concord-new-field">tag</span> {#tag}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

The name of a legacy line.

### <span class="concord-new-field">Named lines</span> {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### <span class="concord-new-field">Legacy line without tag</span> {#tag-legacy-omitted}

When omitted, the name is the script file name or the value after the type, as below. HTTP types, `cron` and `event` use the script file name; `generic`, `rule` and `dns` use the value after the type, or the file name when there is no value.

#### <span class="concord-new-field">http-request</span> {#tag-legacy-http-request}

#### <span class="concord-new-field">http-response</span> {#tag-legacy-http-response}

#### <span class="concord-new-field">cron</span> {#tag-legacy-cron}

#### <span class="concord-new-field">event</span> {#tag-legacy-event}

#### <span class="concord-new-field">generic</span> {#tag-legacy-generic}

#### <span class="concord-new-field">rule</span> {#tag-legacy-rule}

#### <span class="concord-new-field">dns</span> {#tag-legacy-dns}
