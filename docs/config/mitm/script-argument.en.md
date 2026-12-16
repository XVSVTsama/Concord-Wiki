---
description: "Concord MITM script parameters: script-path, timeout, argument, and argument-json."
---

# <span class="concord-new-title">script-path / timeout / argument / argument-json</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">script-path</span> {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

The path of the script file that runs when the line runs, required, relative to the resource directory (`mitm/resources/` under the home directory). In module lines a remote URL may stand here; see [modules](modules/index.md).

## <span class="concord-new-field">timeout</span> {#timeout}

The timeout of one run, in seconds, decimals allowed, a positive value, default `5` seconds. Runs of every type are limited by this value. HTTP types, `rule` and `dns` allow at most `60` seconds; `cron`, `event` and `generic` at most `3600` seconds; larger values count as the cap, and waiting before the run counts toward the timeout.

#### <span class="concord-new-field">http-request</span> {#timeout-http-request}

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">http-response</span> {#timeout-http-response}

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">rule</span> {#timeout-rule}

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### <span class="concord-new-field">dns</span> {#timeout-dns}

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### <span class="concord-new-field">cron</span> {#timeout-cron}

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### <span class="concord-new-field">event</span> {#timeout-event}

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### <span class="concord-new-field">generic</span> {#timeout-generic}

```text
a = type=generic,timeout=3600,script-path=a.js
```

## <span class="concord-new-field">argument</span> {#argument}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

A string argument passed to the script, read as `$argument`.

## <span class="concord-new-field">argument-json</span> {#argument-json}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

A JSON parameter passed to the script, read as `$argument`.

### <span class="concord-new-field">Type</span> {#argument-json-types}

The type of `$argument` matches the JSON: object, array, number, boolean, string

### <span class="concord-new-field">Written together with argument</span> {#argument-json-with-argument}

When written together with `argument`, `$argument` takes the `argument-json` value.

### <span class="concord-new-field">argument-json=null</span> {#argument-json-null}

With `argument-json=null`, `$argument` does not appear.
