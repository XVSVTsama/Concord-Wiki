---
description: "External control API endpoints for connections and DNS queries."
---

# Connections and DNS Queries

## Connections

### GET /connections

A plain request returns the current connection snapshot:

```json
{"downloadTotal": 0, "uploadTotal": 0, "connections": [], "memory": 0}
```

Each entry in `connections` contains `id` (decimal string), `metadata`, `upload`, `download`, `start`, `chains`, `providerChains`, `rule`, and `rulePayload`. `metadata` contains network, source, destination, inbound, process, and sniffing information.

With a WebSocket upgrade, one snapshot is sent immediately and then every `interval` milliseconds (default 1000, minimum 100) as specified by the query parameter.

### DELETE /connections

Closes all connections and returns `204`.

### DELETE /connections/:id

Closes the connection with the given id. An id that cannot be parsed is ignored and the response is still `204`.

## DNS query

### GET /dns/query

Query parameters: `name` (domain name) and `type` (record type, default `A`).

Returns a DNS result object with `Status`, `Question`, `TC`, `RD`, `RA`, `AD`, `CD`, plus `Answer`, `Authority`, and `Additional` when records exist; each record is `{name, type, TTL, data}`. An invalid query type returns `400`; other failures return `500`.
