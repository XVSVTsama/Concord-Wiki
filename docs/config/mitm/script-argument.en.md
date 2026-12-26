---
description: "Concord MITM script parameters: script-path, timeout, argument, and argument-json."
---

# Script parameters

## script-path {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

Required parameter specifying the location of the script file read when the line runs; the path is relative to the resource directory (`mitm/resources/` under the home directory). In a module line, a remote URL may be given here directly; see [modules](modules/index.md) for how it is handled.

## timeout {#timeout}

The timeout for a single script run, in seconds; positive decimals are allowed and the default is `5` seconds. All script types are subject to this limit: HTTP types, `rule`, and `dns` allow at most `60` seconds, while `cron`, `event`, and `generic` allow at most `3600` seconds; larger values are clamped to the corresponding cap. Time spent waiting for a concurrency slot before the run also counts toward the timeout.

#### http-request {#timeout-http-request}

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### http-response {#timeout-http-response}

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### rule {#timeout-rule}

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### dns {#timeout-dns}

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### cron {#timeout-cron}

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### event {#timeout-event}

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### generic {#timeout-generic}

```text
a = type=generic,timeout=3600,script-path=a.js
```

## argument {#argument}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

Passes a string argument to the script; the script obtains the value through `$argument`.

## argument-json {#argument-json}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

Passes an argument to the script as JSON; the parsed value is placed in `$argument`.

### Type {#argument-json-types}

`$argument` preserves the corresponding JSON data type and can be an object, array, number, boolean, or string.

### Written together with argument {#argument-json-with-argument}

When both `argument` and `argument-json` are written, the value parsed from `argument-json` takes precedence.

### argument-json=null {#argument-json-null}

With `argument-json=null`, `$argument` is not defined in the script.
