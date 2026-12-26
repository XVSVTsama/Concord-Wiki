---
description: "External control API endpoints for proxy groups, proxies, delay tests, and proxy providers."
---

# Proxy Groups and Proxies

## Groups

### GET /group

Returns `{"proxies": [...]}`, each item a proxy group object.

### GET /group/:name

Returns one proxy group object with the fields described under `/proxies`; `404` when missing.

### GET /group/:name/delay

Tests the group's nodes and groups, clearing the group's fixed pick before testing.

Query parameters: `url` (optional), `timeout` (required, milliseconds), `expected` (optional status ranges such as `200/204` or `200-299`). Returns an object mapping member names to delays in milliseconds; when no member succeeds, returns `504`.

## Proxies

### GET /proxies

Returns `{"proxies": {"name": object}}` for all proxies and groups. Common fields:

| Field | Meaning |
|---|---|
| `name`, `type` | Name and type |
| `udp`, `uot`, `xudp`, `tfo`, `mptcp`, `smux` | Transport capability flags |
| `alive` | Whether the proxy is currently alive |
| `history` | Delay history entries of `{time, delay}` |
| `extra` | Delay history grouped by test URL |
| `interface`, `routing-mark`, `provider-name`, `dialer-proxy` | Binding and source information |

Groups also carry `now`, `all`, `testUrl`, `hidden`, `icon`, `emptyFallback`, and where applicable `expectedStatus` and `fixed`.

### GET /proxies/:name

Returns one proxy or group object; `404` when missing.

### PUT /proxies/:name

Selects a group member. Body: `{"name": "node or group name"}`. Returns `204`; a missing group returns `404`, while a non-selectable group or a missing member returns `400`.

### DELETE /proxies/:name

Clears a group's fixed pick. Returns `204`; a missing group returns `404`, and a group that does not support a fixed pick returns `400`.

### GET /proxies/:name/delay

Tests one proxy. Query parameters are `url`, `timeout`, and `expected` as for group delay. Returns `{"delay": ms}`; returns `504` on timeout and `503` on other failures.

## Proxy providers

### List proxy providers

`GET /providers/proxies`

Returns `{"providers": {"name": object}}`. Each provider has `name`, `type`, `vehicleType`, `proxies`, `testUrl`, `expectedStatus`, `updatedAt`, and optional `subscriptionInfo`. The list includes `default`, representing the profile's own nodes and groups.

### Get one proxy provider

`GET /providers/proxies/:name`

Returns one provider; `404` when missing.

### Update a proxy provider

`PUT /providers/proxies/:name`

Triggers a provider update. Returns `204` on success, `503` with an error message on failure.

### Proxy provider health check

`GET /providers/proxies/:name/healthcheck`

Triggers a provider health check and returns `204`.

### Get a provider member

`GET /providers/proxies/:name/:proxy`

Returns one member object; `404` when missing.

### Member health check

`GET /providers/proxies/:name/:proxy/healthcheck`

Delay-tests one member; query parameters match single proxy delay; returns `{"delay": ms}` on success.

When `name` is `default`, the provider is a read-only view: `PUT` and the top-level health check return `204` without doing work, while member delay checks still work.
