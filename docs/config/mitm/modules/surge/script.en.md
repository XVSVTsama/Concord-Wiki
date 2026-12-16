# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

Each line is `name = parameter,parameter,…`, with the syntax
of [Scripts](../../script.md). The lines enter the
configuration's `mitm.script` after its own lines, in module
order and then line order. Omitting this section leaves the
configuration's `mitm.script` unchanged.

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

The values of `type` are as follows; `type` omitted or empty
is `generic`, and values are case-insensitive:

| Type | Notes |
|---|---|
| `http-request`, `http-response` | Before the request is sent or after the response returns, when `pattern` matches |
| `cron` | Runs on the `cronexp` schedule |
| `event` | Runs when an event happens |
| `generic` | Run manually by the host |
| `rule` | Answers whether it matches when referenced by a `SCRIPT` rule |
| `dns` | Answers resolution when referenced by `[Host]`'s `script:` |

## <span class="concord-new-field">HTTP request scripts (http-request)</span> {#http-request}

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,script-path=https://cdn.test/check.js
```

A `type=http-request` script runs before the request is
sent; the first line whose `pattern` and header conditions
both match runs. With `requires-body=true` it waits for the
full request body; omitted or `false`, it runs when the
request headers arrive. The script file is given by
[`script-path`](#script-path) on the same line.

## <span class="concord-new-field">HTTP response scripts (http-response)</span> {#http-response}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

A `type=http-response` script runs after the response
returns, before it reaches the client; the first line whose
`pattern` and header conditions both match runs. With
`requires-body=true` it waits for the full response body;
omitted or `false`, it runs when the response headers
arrive. The script file is given by
[`script-path`](#script-path) on the same line.

## <span class="concord-new-field">Scheduled scripts (cron)</span> {#cron}

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

A `type=cron` script runs on the schedule of the `cronexp`
cron expression on the same line, in local time; traffic
does not trigger it. `cronexp` decides when it runs and
[`script-path`](#script-path) which script file runs. A
`cron` script can also be run manually by name by the host.

## <span class="concord-new-field">Event scripts (event)</span> {#event}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
```

A `type=event` script runs when the event named by
[`event-name`](#event-name) on the same line happens;
traffic does not trigger it. An `event` script can also be
run manually by name by the host.

## <span class="concord-new-field">Generic scripts (generic)</span> {#generic}

```text
[Script]
tool = type=generic,script-path=tool.js
```

A `type=generic` script runs when the host runs it manually
by name. A script line with `type` omitted or empty is
likewise `generic`. This type carries no trigger condition
from `pattern`, `cronexp`, or `event-name`.

## <span class="concord-new-field">Rule scripts (rule)</span> {#rule}

```text
[Script]
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

A `type=rule` script runs when a
[`SCRIPT`](rule.md#script) rule references it by name, and
answers whether that rule matches. The reference form is
`SCRIPT,<name>,<policy>`; the rule's policy decides the
outbound on a match, and the script itself carries no
policy.

## <span class="concord-new-field">DNS resolution scripts (dns)</span> {#dns}

```text
[Script]
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

A `type=dns` script runs when a
[`[Host]`](host.md#script-target) `script:<name>` target
references it by name, and answers that domain's resolution.
The reference decides which domain the script resolves; the
script file is given by [`script-path`](#script-path) on the
same line.

## <span class="concord-new-field">Event name (event-name)</span> {#event-name}

```text
[Script]
net = type=event,event-name=engine-started,script-path=net.js
```

The event an `event` script runs on, one of
`network-changed`, `engine-started`, and `profile-reloaded`:
a network change, the engine starting, and a configuration
reload. `event-name` decides only the trigger event of
`event` scripts; other types are not triggered by it.

## <span class="concord-new-field">Script enable switch (enable)</span> {#enable}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

With `enable=false` (`false` case-insensitive), the script
on that line does not run. With any other value, or with
`enable` omitted, the script runs by its `type`. When either
this key or [`enabled`](#enabled) is `false`, the script
does not run.

## <span class="concord-new-field">Script enable switch (enabled)</span> {#enabled}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

With `enabled=false` (`false` case-insensitive), the script
on that line does not run. With any other value, or with
`enabled` omitted, the script runs by its `type`. When
either this key or [`enable`](#enable) is `false`, the
script does not run.

## <span class="concord-new-field">Script file path (script-path)</span> {#script-path}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

The script file that runs for that line. A `script-path`
written as a URL is fetched in the background; written as a
relative path, the script file is the corresponding file in
`attachments`. `script-path` is independent of `type`:
`type` decides when it runs, `script-path` which file runs.
