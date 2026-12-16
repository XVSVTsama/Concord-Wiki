# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
clean2 = type=HTTP-RESPONSE,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

Lines enter the configuration `mitm.script` after the configuration's own lines, modules in module order and lines in line order, omitting this section leaving the configuration `mitm.script` unchanged; an omitted or empty `type` means `generic`, values are case-insensitive, and the script file is given by [`script-path`](#script-path) on the same line.

## <span class="concord-new-title">http-request</span> {#http-request}

```text
check = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=check.js
check2 = type=http-request,pattern=^https://api\.example\.com/,requires-body=false,script-path=check.js
```

Runs before the request is sent, the first line whose `pattern` and header conditions both match running; `requires-body=true` waits for the complete request body, omission or `false` runs when the request headers arrive.

## <span class="concord-new-title">http-response</span> {#http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
clean2 = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Runs after the response returns and before it reaches the client, the first line whose `pattern` and header conditions both match running; `requires-body=true` waits for the complete response body, omission or `false` runs when the response headers arrive.

## <span class="concord-new-title">cron</span> {#cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Runs on schedule in local time by the `cronexp` cron expression on the same line, is not triggered by traffic, and can also be run manually by the host by name.

## <span class="concord-new-title">event</span> {#event}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

Runs when the event named by [`event-name`](#event-name) on the same line occurs, is not triggered by traffic, and can also be run manually by the host by name.

## <span class="concord-new-title">generic</span> {#generic}

```text
tool = type=generic,script-path=tool.js
tool2 = script-path=tool.js
tool3 = type=,script-path=tool.js
```

Runs when run manually by the host by name, a script line with `type` omitted or empty likewise being `generic`; this type carries no trigger condition (`pattern`, `cronexp`, `event-name`).

## <span class="concord-new-title">rule</span> {#rule}

```text
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

Runs when referenced by name from a [`SCRIPT`](rule.md#script) rule, the script answering whether that rule matches; the rule's policy decides the outbound on a match and the script itself carries no policy.

## <span class="concord-new-title">dns</span> {#dns}

```text
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

Runs when referenced by name from a [`[Host]`](host.md#script-target) `script:<name>` target, the script answering that domain's resolution result, the reference deciding only which domain the script resolves.

## <span class="concord-new-title">event-name</span> {#event-name}

```text
net = type=event,event-name=network-changed,script-path=net.js
net2 = type=event,event-name=engine-started,script-path=net.js
net3 = type=event,event-name=profile-reloaded,script-path=net.js
```

The event name on which an `event` script runs (`network-changed` for a network change, `engine-started` for engine start, `profile-reloaded` for a configuration reload), deciding only the trigger event of `event` scripts, other types not being triggered by it.

## <span class="concord-new-title">enable</span> {#enable}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

With `enable=false` (`false` case-insensitive) this line's script does not run, and with any other value or omission it runs by its `type`; if either this or [`enabled`](#enabled) is `false`, the script does not run.

## <span class="concord-new-title">enabled</span> {#enabled}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

With `enabled=false` (`false` case-insensitive) this line's script does not run, and with any other value or omission it runs by its `type`; if either this or [`enable`](#enable) is `false`, the script does not run.

## <span class="concord-new-title">script-path</span> {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

The script file run when this line runs, independent of `type` (`type` decides when it runs); a URL is fetched in the background, a relative path is the corresponding file in `attachments`.
