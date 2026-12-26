---
description: "Concord MITM scripts: type values http-request, http-response, rule, dns, cron, event, and generic."
---

# type {#type}

`type` determines when the script is triggered, which objects it can read, and how it must answer. If omitted or left empty, it is treated as `generic`; type values are case-insensitive.

### http-request {#type-http-request}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Runs before the request is sent to the upstream server. The first rule in the list whose `pattern` and header conditions both match is executed, and no others run. With `requires-body=true`, it first waits for the complete request body; otherwise it starts running when the request headers arrive. The script can use `$done` to modify the URL, request headers, and any request body that has been read, or to return a response directly or abort the request; the request is accessed through `$request`.

### http-response {#type-http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Runs after the upstream response is received and before the response is handed to the client; likewise, only the first rule whose URL and header conditions both match is executed. With `requires-body=true`, it waits for the complete response body; otherwise it can run as soon as the response headers arrive. Through `$done`, the script can modify the status code, response headers, and any body that has been read, or abort the response; at this point it can access both the original request `$request` (without body) and `$response`.

### rule {#type-rule}

```text
pick = type=rule,script-path=pick.js
```

Runs when a `SCRIPT,pick,DIRECT` rule references the script, and the script decides whether the rule matches. The script reads the connection information object `$request` (see the [runtime API](runtime-request-response.md#request-response) for the fields) and gives a boolean result through `$done({matched: true})` or `$done({matched: false})`.

### dns {#type-dns}

```text
resolve = type=dns,script-path=resolve.js
```

Runs when a `hosts` entry designates the script for a domain as `script:resolve`, and the script supplies the resolution answer. The domain to resolve is in `$domain`; the script returns an object such as `$done({address: "1.2.3.4"})`, and the available result fields are described in the [runtime API](runtime-done.md#done).

### cron {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Runs on the schedule given by the `cronexp` expression in the device's local time.

#### Times missed while asleep {#type-cron-sleep}

If multiple trigger times are missed while the device sleeps, only one catch-up run occurs after it wakes.

#### Previous run unfinished {#type-cron-overlap}

If the previous run has not finished, this trigger is skipped directly.

#### $cronexp {#type-cron-cronexp}

The script can read the raw cron expression written on the line through `$cronexp`.

#### $done {#type-cron-done}

When this kind of script is run manually, the value passed to `$done` is shown as the run result.

### event {#type-event}

Runs when the event specified by `event-name` is triggered; `$event.name` in the script holds the current event name.

#### network-changed {#event-network-changed}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

Triggered when the network state changes.

#### engine-started {#event-engine-started}

```text
net = type=event,event-name=engine-started,script-path=net.js
```

Triggered when the core engine finishes starting.

#### profile-reloaded {#event-profile-reloaded}

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

Triggered after the configuration has been reloaded and applied.

### generic {#type-generic}

```text
clean = type=generic,script-path=clean.js
```

Runs when executed manually by name; `cron` and `event` scripts also support manual runs.

#### $trigger {#type-generic-trigger}

On a manual run, `$trigger` is the string `"button"`.

#### $event.name {#type-generic-event-name}

When an `event` script is run manually, `$event.name` is `"manually"`.
