# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

Each line is `name = parameter,parameter,…`, with the syntax of [Scripts](../../script.md).

The lines enter the configuration's `mitm.script` after its own lines, in module order and then line order.

Omitting this section leaves the configuration's `mitm.script` unchanged.

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
clean2 = type=HTTP-RESPONSE,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

`type` omitted or empty is `generic`, and values are case-insensitive.

## <span class="concord-new-title">http-request</span> {#http-request}

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,script-path=https://cdn.test/check.js
```

A `type=http-request` script runs before the request is sent.

The first line whose `pattern` and header conditions both match runs.

### <span class="concord-new-title">`requires-body`</span>

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=check.js
check2 = type=http-request,pattern=^https://api\.example\.com/,requires-body=false,script-path=check.js
```

With `requires-body=true` it waits for the full request body.

Omitted or `false`, it runs when the request headers arrive.

### <span class="concord-new-title">Script file</span>

The script file is given by [`script-path`](#script-path) on the same line.

## <span class="concord-new-title">http-response</span> {#http-response}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

A `type=http-response` script runs after the response returns, before it reaches the client.

The first line whose `pattern` and header conditions both match runs.

### <span class="concord-new-title">`requires-body`</span>

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
clean2 = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

With `requires-body=true` it waits for the full response body.

Omitted or `false`, it runs when the response headers arrive.

### <span class="concord-new-title">Script file</span>

The script file is given by [`script-path`](#script-path) on the same line.

## <span class="concord-new-title">cron</span> {#cron}

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

A `type=cron` script runs on the schedule of the `cronexp` cron expression on the same line, in local time.

Traffic does not trigger it.

### <span class="concord-new-title">`cronexp` and `script-path`</span>

`cronexp` decides when it runs.

[`script-path`](#script-path) decides which script file runs.

### <span class="concord-new-title">Manual run</span>

A `cron` script can also be run manually by name by the host.

## <span class="concord-new-title">event</span> {#event}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
```

A `type=event` script runs when the event named by [`event-name`](#event-name) on the same line happens.

Traffic does not trigger it.

### <span class="concord-new-title">Manual run</span>

An `event` script can also be run manually by name by the host.

## <span class="concord-new-title">generic</span> {#generic}

```text
[Script]
tool = type=generic,script-path=tool.js
tool2 = script-path=tool.js
tool3 = type=,script-path=tool.js
```

A `type=generic` script runs when the host runs it manually by name.

### <span class="concord-new-title">`type` omitted or empty</span>

A script line with `type` omitted or empty is likewise `generic`.

### <span class="concord-new-title">Trigger conditions</span>

This type carries no trigger condition from:

- `pattern`
- `cronexp`
- `event-name`

## <span class="concord-new-title">rule</span> {#rule}

```text
[Script]
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

A `type=rule` script runs when a [`SCRIPT`](rule.md#script) rule references it by name.

It answers whether that rule matches.

### <span class="concord-new-title">Reference form</span>

```text
[Rule]
SCRIPT,pick,Proxy
```

The reference form is `SCRIPT,<name>,<policy>`.

The rule's policy decides the outbound on a match, and the script itself carries no policy.

## <span class="concord-new-title">dns</span> {#dns}

```text
[Script]
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

A `type=dns` script runs when a [`[Host]`](host.md#script-target) `script:<name>` target references it by name.

It answers that domain's resolution.

### <span class="concord-new-title">Reference and script file</span>

The reference decides which domain the script resolves.

The script file is given by [`script-path`](#script-path) on the same line.

## <span class="concord-new-title">event-name</span> {#event-name}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
net2 = type=event,event-name=engine-started,script-path=net.js
net3 = type=event,event-name=profile-reloaded,script-path=net.js
```

The event an `event` script runs on, one of:

- `network-changed`: a network change
- `engine-started`: the engine starting
- `profile-reloaded`: a configuration reload

### <span class="concord-new-title">Scope</span>

`event-name` decides only the trigger event of `event` scripts.

Other types are not triggered by it.

## <span class="concord-new-title">enable</span> {#enable}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

With `enable=false` (`false` case-insensitive), the script on that line does not run.

### <span class="concord-new-title">Other values and omission</span>

With any other value, or with `enable` omitted, the script runs by its `type`.

### <span class="concord-new-title">With `enabled`</span>

When either this key or [`enabled`](#enabled) is `false`, the script does not run.

## <span class="concord-new-title">enabled</span> {#enabled}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

With `enabled=false` (`false` case-insensitive), the script on that line does not run.

### <span class="concord-new-title">Other values and omission</span>

With any other value, or with `enabled` omitted, the script runs by its `type`.

### <span class="concord-new-title">With `enable`</span>

When either this key or [`enable`](#enable) is `false`, the script does not run.

## <span class="concord-new-title">script-path</span> {#script-path}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

The script file that runs for that line.

### <span class="concord-new-title">URL</span>

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

A `script-path` written as a URL is fetched in the background.

### <span class="concord-new-title">Relative path</span>

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

A `script-path` written as a relative path takes the corresponding file in `attachments`.

### <span class="concord-new-title">With `type`</span>

`script-path` is independent of `type`.

`type` decides when it runs, `script-path` which file runs.
