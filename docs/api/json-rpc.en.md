---
description: "Concord JSON-RPC 2.0 API: the embedding interface over a desktop subprocess and Android libconcord.so, core.hello, error kinds and the method list."
---

# <span class="concord-new-title">JSON-RPC 2.0 API</span> <span class="concord-new-badge">✦ New in Concord</span> {#json-rpc-20-api}

An application runs Concord as a subprocess on desktop, or loads `libconcord.so` on Android, and drives it over JSON-RPC 2.0.

The scope covers configuration, connections, traffic, logs, and DNS queries, with cancellation and live streaming.

## <span class="concord-new-field">Desktop subprocess and `libconcord.so`</span>

The desktop subprocess reads a session token from standard input and dials the socket the host is listening on.

Once the tokens match, the two sides exchange length-prefixed JSON frames over that connection: a 4-byte little-endian length followed by a JSON message of that length; one frame is one JSON-RPC message.

On Android, the same messages are exchanged through the C ABI of `libconcord.so`.

A single message is limited to 64 MiB (`maxMessage`), and a single reply to 1 GiB.

A batch of stream events is limited to 51200 bytes (`maxBatchBytes`).

## <span class="concord-new-field">`core.hello`</span>

The first call on each connection must be `core.hello`, giving the range of protocol versions the client supports and information about itself. The current protocol version is 1.

The reply gives the negotiated protocol version, server and platform information, limits, the list of available methods, feature switches (`mitm`, `ech`, `systemStack`), and the engine state.

Declaring `debug` in `capabilities` unlocks the debug methods on builds with the debug capability.

```json
{"jsonrpc":"2.0","id":0,"method":"core.hello","params":{"protocol":{"min":1,"max":1},"client":{"name":"app","version":"1.0"}}}
```

## <span class="concord-new-field">`unary`, `stream`, `rpc`</span>

- `unary` (ordinary call): one request and one reply;
- `stream`: first returns a subscription number and an optional snapshot, then pushes batches of events as notifications, with parameters `sub` (subscription number), `seq` (sequence number), and `data` (array of events); dropped events carry a `dropped` count, and when resynchronisation is needed, `resync: true`;
- `rpc`: contains only `core.hello`.

### `$/credit`, `$/cancel`

Stream pushing is controlled by credit: the default credit is 4, and the batching window is 16 ms.

The host replenishes credit with `$/credit` notifications and cancels in-progress calls by request id with `$/cancel` notifications.

A cancelled call is answered with a `cancelled` error.

## <span class="concord-new-field">`data.kind`</span>

Error replies are JSON-RPC error objects, with `data.kind` distinguishing the kind.

### `invalid_params` `-32602`

Parameters do not meet the requirements, with the path of the offending field.

### `unsupported` `-32601`

Method or capability not supported.

### `not_found` `-32010`

Entity does not exist.

### `rejected` `-32011`

Request rejected, with a list of problems.

### `conflict` `-32012`

State conflict.

### `cancelled` `-32014`

Call cancelled.

### `timeout` `-32015`

Call timed out.

### `unavailable` `-32016`

Target unavailable.

### `payload_too_large` `-32017`

Limit exceeded.

### `internal` `-32603`

Internal error.

## <span class="concord-new-field">81 methods (`schema/api.json`)</span>

There are 81 methods in total; for parameter and result types, see `schema/api.json`.

Of these, 10 are stream methods: `proxy.watch`, `delay.run`, `traffic.watch`, `connection.watch`, `dns.watch`, `log.watch`, `route.watch`, `events.watch`, `engine.state`, `mesh.watch`.

The rest are `unary`, and `core.hello` is `rpc`.

### `core`

`core.hello`, `core.init`, `core.releaseMemory`, `core.stats`, `core.capabilities`, `core.setPressure`, `core.lastWarnings`

Handshake, initialisation, statistics, capabilities, memory pressure, and load warnings.

### `config`

`config.apply`, `config.patch`, `config.general`, `config.validate`, `config.decrypt`, `config.read`

Apply, partially modify, read, and validate the configuration.

### `profile`

`profile.inspect`, `profile.outbounds`, `profile.build`, `profile.clearEffect`

Inspect and build configuration text.

### `proxy`

`proxy.groups`, `proxy.watch`, `proxy.select`, `proxy.definition`, `proxy.states`

Proxy group and node state, selection.

### `delay`

`delay.test`, `delay.run`

Delay testing.

### `validate`

`validate.proxies`, `validate.filters`

Validate nodes and filters.

### `convert`

`convert.subscription`, `convert.encodeLinks`, `convert.decodeLinks`

Subscription and share-link conversion.

### `provider`

`provider.list`, `provider.get`, `provider.update`, `provider.sideLoad`, `provider.healthCheck`

Provider list, update, and health check.

### `rule`

`rule.list`

Rules.

### `ruleSet`

`ruleSet.dump`, `ruleSet.compile`, `ruleSet.inspect`

Rule sets.

### `geo`

`geo.update`

Update Geo data.

### `traffic`

`traffic.watch`, `traffic.reset`

Traffic.

### `usage`

`usage.take`, `usage.ack`, `usage.stop`

Usage.

### `connection`

`connection.watch`, `connection.close`

Connection observation and closing.

### `network`

`network.reset`, `network.update`

Network change notifications.

### `dns`

`dns.clearCache`, `dns.flushFakeIp`, `dns.query`, `dns.watch`

DNS cache and queries.

### `log`

`log.watch`

Log stream.

### `route`

`route.watch`

Route stream.

### `events`

`events.watch`

Event stream.

### `engine`

`engine.state`, `engine.start`, `engine.stop`

Engine start/stop.

### `tun`

`tun.start`, `tun.stop`

TUN start/stop.

### `mesh`

`mesh.status`, `mesh.watch`, `mesh.setExitNode`, `mesh.logout`, `mesh.login`, `mesh.ping`

Tailscale node status and control.

### `probe`

`probe.outboundIp`, `probe.services`

Outbound IP and service probing.

### `mitm`

`mitm.certificate`, `mitm.generateCertificate`, `mitm.validate`, `mitm.readModule`, `mitm.moduleStatus`, `mitm.fetchModule`, `mitm.issueCertificate`, `mitm.runScript`, `mitm.exchanges`, `mitm.query`, `mitm.exchange`, `mitm.body`

MITM certificates, modules, scripts, and capture records; requires the `mitm` capability.

### `debug`

`debug.crash`

Debugging; requires the `debug` capability.
