---
description: "Concord API: the JSON-RPC 2.0 embedding interface, the Clash REST API and the concord command line."
---

# API

Concord provides three sets of control interfaces:

- **JSON-RPC 2.0 API**: for a host application to drive it embedded; methods and types are described by `schema/api.json`;
- **Clash REST API**: provided by the configuration's `external-controller` and `secret`, for dashboards to connect to;
- **Command line**: `concord run` runs standalone, `concord -t` validates the configuration.

## <span class="concord-new-field">JSON-RPC 2.0 API</span> <span class="concord-new-badge">✦ New in Concord</span> {#json-rpc-20-api}

An application runs Concord as a subprocess on desktop, or loads `libconcord.so` on Android,
and drives it over JSON-RPC 2.0: configuration, connections, traffic, logs, and DNS queries, with cancellation and live streaming.

### <span class="concord-new-field">Connection and transport</span>

The desktop subprocess reads a session token from standard input and dials the socket the host is listening on.
After both sides prove they hold the same token, they exchange length-prefixed JSON frames over that connection:
a 4-byte little-endian length followed by a JSON message of that length; one frame is one JSON-RPC message.
On Android, the same messages are exchanged through the C ABI of `libconcord.so`.

A single message is limited to 64 MiB (`maxMessage`), and a single reply to 1 GiB.
A batch of stream events is limited to 51200 bytes (`maxBatchBytes`).

### <span class="concord-new-field">Handshake</span>

The first call on each connection must be `core.hello`, giving the range of protocol versions the client supports and information about itself.
The current protocol version is 1. The reply gives the negotiated protocol version, server and platform information, limits,
the list of available methods, feature switches (`mitm`, `ech`, `systemStack`), and the engine state.
Declaring `debug` in `capabilities` unlocks the debug methods on builds with the debug capability.

```json
{"jsonrpc":"2.0","id":0,"method":"core.hello","params":{"protocol":{"min":1,"max":1},"client":{"name":"app","version":"1.0"}}}
```

### <span class="concord-new-field">Calls, streams, and cancellation</span>

Methods fall into three classes. An ordinary call (unary) has one request and one reply.
A stream first returns a subscription number and an optional snapshot, then pushes batches of events as notifications.
The parameters include `sub` (subscription number), `seq` (sequence number), and `data` (array of events).
Dropped events carry a `dropped` count, and when resynchronisation is needed, `resync: true`.
The RPC class (rpc) is answered by the RPC layer itself, and contains only `core.hello`.

Stream pushing is controlled by credit: the default credit is 4, and the batching window is 16 ms.
The host replenishes credit with `$/credit` notifications and cancels in-progress calls by request id with `$/cancel` notifications.
A cancelled call is answered with a `cancelled` error.

Error replies are JSON-RPC error objects, with `data.kind` distinguishing the kind:

| `kind` | `code` | Description |
| --- | --- | --- |
| `invalid_params` | -32602 | Parameters do not meet the requirements, with the path of the offending field |
| `unsupported` | -32601 | Method or capability not supported |
| `not_found` | -32010 | Entity does not exist |
| `rejected` | -32011 | Request rejected, with a list of problems |
| `conflict` | -32012 | State conflict |
| `cancelled` | -32014 | Call cancelled |
| `timeout` | -32015 | Call timed out |
| `unavailable` | -32016 | Target unavailable |
| `payload_too_large` | -32017 | Limit exceeded |
| `internal` | -32603 | Internal error |

### <span class="concord-new-field">Method groups</span>

There are 81 methods in total, listed by group. For parameter and result types, see `schema/api.json`.
Of these, 10 are stream methods: `proxy.watch`, `delay.run`, `traffic.watch`, `connection.watch`,
`dns.watch`, `log.watch`, `route.watch`, `events.watch`, `engine.state`, `mesh.watch`;
the rest are ordinary calls, and `core.hello` is of the RPC class.

| Group | Methods | Purpose |
| --- | --- | --- |
| `core` | `hello`, `init`, `releaseMemory`, `stats`, `capabilities`, `setPressure`, `lastWarnings` | Handshake, initialisation, statistics, capabilities, memory pressure, and load warnings |
| `config` | `apply`, `patch`, `general`, `validate`, `decrypt`, `read` | Apply, partially modify, read, and validate the configuration |
| `profile` | `inspect`, `outbounds`, `build`, `clearEffect` | Inspect and build configuration text |
| `proxy` | `groups`, `watch`, `select`, `definition`, `states` | Proxy group and node state, selection |
| `delay` | `test`, `run` | Delay testing |
| `validate` | `proxies`, `filters` | Validate nodes and filters |
| `convert` | `subscription`, `encodeLinks`, `decodeLinks` | Subscription and share-link conversion |
| `provider` | `list`, `get`, `update`, `sideLoad`, `healthCheck` | Provider list, update, and health check |
| `rule` / `ruleSet` | `rule.list`; `ruleSet.dump`, `ruleSet.compile`, `ruleSet.inspect` | Rules and rule sets |
| `geo` | `update` | Update Geo data |
| `traffic` / `usage` | `traffic.watch`, `traffic.reset`; `usage.take`, `usage.ack`, `usage.stop` | Traffic and usage |
| `connection` | `watch`, `close` | Connection observation and closing |
| `network` | `reset`, `update` | Network change notifications |
| `dns` | `clearCache`, `flushFakeIp`, `query`, `watch` | DNS cache and queries |
| `log` / `route` / `events` | `log.watch`, `route.watch`, `events.watch` | Log, route, and event streams |
| `engine` / `tun` | `engine.state`, `engine.start`, `engine.stop`; `tun.start`, `tun.stop` | Engine and TUN start/stop |
| `mesh` | `status`, `watch`, `setExitNode`, `logout`, `login`, `ping` | Tailscale node status and control |
| `probe` | `outboundIp`, `services` | Outbound IP and service probing |
| `mitm` | `certificate`, `generateCertificate`, `validate`, `readModule`, `moduleStatus`, `fetchModule`, `issueCertificate`, `runScript`, `exchanges`, `query`, `exchange`, `body` | MITM certificates, modules, scripts, and capture records; requires the `mitm` capability |
| `debug` | `crash` | Debugging; requires the `debug` capability |

## Clash REST API

The configuration's `external-controller` (listen address) and `secret` provide the Clash REST and WebSocket API.
Dashboards such as metacubexd, zashboard, and yacd connect the same way they connect to other Clash cores.
Requests are authenticated with `Authorization: Bearer <secret>`; when `secret` is empty, there is no authentication.
WebSocket connections can also put the secret in the `token` query parameter. CORS is supported; see `external-controller-cors`.

When running standalone (`concord run`), both are read from the configuration. When embedded in a host, they are set by the host,
the values in the configuration are ignored, and this is noted in the load report as `info`.

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
secret: "your-secret"
```

Main endpoints:

| Endpoint | Description |
| --- | --- |
| `GET /` | `{"hello":"concord"}` |
| `GET /version` | Version, with `meta: true` |
| `GET /traffic`, `GET /memory`, `GET /logs` | Traffic, memory, and log streams |
| `GET /configs`, `PUT /configs`, `PATCH /configs` | Read, replace, and partially modify the configuration |
| `POST /configs/geo` | Update Geo data (MMDB, ASN, GEOSITE); replies after all are done |
| `GET /proxies`, `GET /proxies/:name`, `PUT /proxies/:name`, `DELETE /proxies/:name`, `GET /proxies/:name/delay` | Nodes and proxy groups, selection, and delay testing |
| `GET /group`, `GET /group/:name`, `GET /group/:name/delay` | Proxy group list, a single proxy group, and in-group delay testing |
| `GET /rules`, `PATCH /rules/disable` | Rule list and disabling |
| `GET /connections`, `DELETE /connections`, `DELETE /connections/:id` | Connection list and closing |
| `GET /providers/proxies`, `GET /providers/proxies/:name`, `PUT /providers/proxies/:name`, `GET /providers/proxies/:name/healthcheck` | Proxy provider viewing, update, and health check |
| `GET /providers/proxies/:name/:proxy`, `GET /providers/proxies/:name/:proxy/healthcheck` | Viewing and delay testing of a node within a provider; `:name` can be `default` |
| `GET /providers/rules`, `PUT /providers/rules/:name` | Rule provider list and update |
| `POST /cache/fakeip/flush`, `POST /cache/dns/flush` | Clear the fake-ip and DNS caches |
| `GET /dns/query` | DNS query |

`PATCH /configs` can modify live: `mode`, `log-level`, `ipv6`, `allow-lan`, `bind-address`,
`lan-allowed-ips`, `lan-disallowed-ips`, `mixed-port`, `tcp-concurrent`,
`find-process-mode`. When running standalone it can also modify `tun`'s `enable`, `device`, and `auto-route`
(`tun.stack` is ignored).
`port`, `socks-port`, `redir-port`, `tproxy-port`, `tuic-server`, `ss-config`,
`vmess-config`, `tcptun-config`, `udptun-config`, `skip-auth-prefixes`,
`interface-name`, and `sniffing` cannot be changed this way: if they appear in a request, the whole request is rejected with 400, naming the setting.
Other unknown settings are ignored.

The body of `PUT /configs` can carry `path` (only files inside the home directory are accepted) or `payload` (the full configuration text);
when both are empty, the configuration from startup is re-read. When embedded in a host this is rejected, and the host reloads the configuration.
After a new configuration is installed it replaces the working copy `config.yaml`; if that file cannot be written, it is not installed.

`/restart`, `/upgrade`, `/debug`, `/storage`, and `/ui` are not served and reply 501.

## Command line

```sh
concord run -c config.yaml
concord -t -c config.yaml
```

### concord run

Loads the configuration and opens the listeners declared in it (`mixed-port`, `port`, `socks-port`, `redir-port`,
`tproxy-port`, `tun`, `listeners`, `tunnels`, `ss-config`, `vmess-config`),
writing logs to standard error according to the configuration's `log-level`.

Ctrl-C or SIGTERM stops it. On macOS and Linux, SIGHUP re-reads the configuration.
A configuration that fails validation does not replace the running configuration, and the error is logged.
A configuration declaring protocol server listeners runs as a server with the same command; there is no separate server mode.

| Option | Description |
| --- | --- |
| `-c`, `-f`, `--config <file>` | Configuration to run; default is `config.yaml` in the home directory |
| `-d`, `--directory <directory>` | Home directory; default `~/.config/concord` |
| `--memory-watchdog` | Enable the process memory watchdog |
| `--memory-limit <bytes>` | Enable the watchdog with a process memory limit |
| `--memory-safety-margin <bytes>` | Safety margin for the watchdog |
| `--memory-report-only` | Only record memory pressure, without closing connections |
| `-h`, `--help` | Print help |

The home directory holds the working copy `config.yaml`, provider caches, and Geo data.
The working copy is replaced by the `-c` file on every start and reload; edit the `-c` file, not the copy.

### concord -t

Loads only, without running, and prints what applying the configuration would report (JSON).
`-c`/`--config <file>` is required (`-f` is not accepted). `--android` validates the way the Android build loads it.
On successful load it prints `{"warnings": [{"level", "code", "path", "message"}]}`, with status code 0.
A `level` of `warning` means a problem that changes behaviour; `info` means the rest.
An entry about a configuration key also carries `key` (a DNS upstream carries its index);
an entry about a node or a listener also carries `subject` (`{"kind", "name"}`).
On load failure it prints `{"error": "..."}` and exits with status code 1.

When MITM is enabled, unreadable MITM lines are skipped line by line and reported (`mitm_line`, with the configuration line number).
jq and cron expressions, scripts, and the files they reference are validated when that section is applied.
