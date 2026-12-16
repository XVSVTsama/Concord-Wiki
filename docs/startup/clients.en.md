# Clients and dashboards

Concord itself is a core. On desktop and mobile, dashboards connect to it, or applications embed it.

## Dashboards

The configuration's `external-controller` and `secret` provide the Clash REST API, and dashboards such as metacubexd, zashboard, and yacd can connect the same way they connect to other Clash cores. For the fields, see [General settings](../config/general.md); for the interface description, see [Clash REST API](../api/clash-rest.md).

## Embedding applications

An application can embed Concord in two ways and drive it through the JSON-RPC 2.0 API (configuration, connections, traffic, logs, and DNS queries, including cancellation and live streaming):

- Desktop: run Concord as a subprocess;
- Android: load `libconcord.so`.

FlClash is built this way. For the JSON-RPC interface description, see [JSON-RPC 2.0 API](../api/json-rpc.md).
