---
description: "Concord external control API overview: access, authentication, relation to configuration, and endpoint index."
---

# API Overview

The external controller provides runtime state reading, proxy group operations, connection management, and running configuration adjustment over HTTP and WebSocket.

## Access

See [External Controller](../config/general/external-controller.md) for enabling the external controller and setting the access secret. Below, `<API base>` means the controller's listen address.

- Normal requests: `Authorization: Bearer <secret>`. When no secret is set, authentication is not required.
- WebSocket: besides headers, the secret may be passed as `token=<secret>` in the query string.
- Requests and responses are JSON; failures are usually `{"message": "..."}`.
- Streaming endpoints send one JSON value per line over chunked HTTP, or one JSON value per WebSocket text message.

```sh
curl -H 'Authorization: Bearer <secret>' http://<API base>/version
curl -H 'Authorization: Bearer <secret>' 'http://<API base>/proxies/auto/delay?url=https%3A%2F%2Fexample.com&timeout=5000'
```

## Relation to configuration

Configuration pages describe field semantics, values, and loading rules; these pages describe the operating interfaces of the running core.

- The core reads configuration on start and reload; API calls read or modify the running configuration, proxy groups, rules, connections, and statistics.
- `/configs` reads, patches, or reloads the running configuration; proxy groups, rules, connections, and live data have their own endpoints.
- The controller's own listen address, secret, and cross-origin settings belong to the configuration, as described in [External Controller](../config/general/external-controller.md).
- Field semantics and syntax are documented in the configuration section and are not repeated here.

## Endpoint index

| Page | Endpoints |
|---|---|
| [Runtime Configuration](config.md) | `GET /version`, `GET/PATCH/PUT /configs`, `POST /configs/geo`, `POST /cache/fakeip/flush`, `POST /cache/dns/flush` |
| [Proxy Groups and Proxies](proxies.md) | `/group`, `/proxies`, `/providers/proxies` and subpaths |
| [Rules and Rule Providers](rules.md) | `/rules`, `PATCH /rules/disable`, `/providers/rules` |
| [Connections and DNS Queries](connections.md) | `/connections`, `GET /dns/query` |
| [Live Information](live.md) | `/logs`, `/traffic`, `/memory` |
