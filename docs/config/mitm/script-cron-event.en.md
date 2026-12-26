---
description: "Concord MITM script parameters: cronexp, event-name, and tag."
---

# Scheduling and identifiers

## cronexp {#cronexp}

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

The trigger schedule expression for `cron` scripts, required. The standard form has five fields: minute, hour, day, month, weekday; with six fields, the first field represents seconds. Each field supports `*`, `?`, a single value, a comma-separated list, an `a-b` range, and `/step`. Months may use the English abbreviations `jan` through `dec`, and weekdays `sun` through `sat`, with both `0` and `7` representing Sunday. When both day and weekday are restricted to non-wildcard conditions, matching either one triggers the script. All times are calculated in the device's local time zone.

## event-name {#event-name}

An `event` script must specify `event-name`; available events include `network-changed`, `engine-started`, and `profile-reloaded`.

## tag {#tag}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

A legacy script line uses `tag` to specify the script name.

### Named lines {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### Legacy lines without tag {#tag-legacy-omitted}

When `tag` is omitted, the name depends on the script type: HTTP types, `cron`, and `event` take the script file name directly; `generic`, `rule`, and `dns` take the value after the type keyword, or fall back to the script file name when there is no such value.

#### http-request {#tag-legacy-http-request}

#### http-response {#tag-legacy-http-response}

#### cron {#tag-legacy-cron}

#### event {#tag-legacy-event}

#### generic {#tag-legacy-generic}

#### rule {#tag-legacy-rule}

#### dns {#tag-legacy-dns}
