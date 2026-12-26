---
description: "External control API runtime configuration endpoints: version, running config, Geo updates, and cache flushes."
---

# Runtime Configuration

## GET /version

Returns version information:

| Field | Meaning |
|---|---|
| `meta` | Always `true` |
| `version` | Version string beginning with `v` |

## GET /configs

Returns the running configuration as a JSON object containing the active ports, mode, log level, LAN settings, IPv6, TUN, sniffing, and Geo update fields.

## PATCH /configs

Patches the running configuration with a JSON object; only supplied fields apply. Fields that can be changed live:

`mode`, `log-level`, `ipv6`, `allow-lan`, `bind-address`, `lan-allowed-ips`, `lan-disallowed-ips`, `mixed-port`, `tcp-concurrent`, `find-process-mode`, and `enable`, `device`, `auto-route` under `tun`.

If the request names a field that cannot be changed this way (`port`, `socks-port`, `redir-port`, `tproxy-port`, `tuic-server`, `ss-config`, `vmess-config`, `tcptun-config`, `udptun-config`, `skip-auth-prefixes`, `interface-name`, `sniffing`) with a non-`null` value, the whole request returns `400` listing those fields and nothing is applied. Unknown fields are ignored. Success returns `204`.

## PUT /configs

Reloads the configuration. Query parameters:

- `force=true` applies `port`, `socks-port`, `mixed-port`, `redir-port`, `tproxy-port`, `allow-lan`, `bind-address`, `lan-allowed-ips`, `lan-disallowed-ips`, and `skip-auth-prefixes` from the new profile; without it, their current values stay. `ss-config`, `vmess-config`, and `tuic-server` listeners always follow the new profile.

Request body:

- `{"payload": "full profile text"}` uses the given profile directly.
- `{"path": "absolute path inside the home directory"}` reads a file inside the home directory.

If both are present, `payload` wins; if both are empty, the started profile file is read again. After validation, the new profile replaces the working `config.yaml`; if that file cannot be written, it is not installed. Success returns `204`; invalid requests or failed profiles return `400` with an error message.

## POST /configs/geo

Updates Geo databases in order: `MMDB`, `ASN`, `GEOSITE`. An update already running for the same database is awaited; returns `204` when all finish. A failure returns `500` with a message naming failed, still-updating, or not-started databases.

## Cache

| Endpoint | Meaning |
|---|---|
| `POST /cache/fakeip/flush` | Flushes the fake-ip cache; `204` on success, `400` with an error message on failure |
| `POST /cache/dns/flush` | Flushes the DNS cache; returns `204` |
