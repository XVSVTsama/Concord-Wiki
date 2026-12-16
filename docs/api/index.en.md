---
description: "Concord API: the JSON-RPC 2.0 embedding interface, the Clash REST API and the concord command line."
---

# API

Concord provides three sets of control interfaces:

- **[JSON-RPC 2.0 API](json-rpc.md)**: for a host application to drive it embedded; methods and types are described by `schema/api.json`;
- **[Clash REST API](clash-rest.md)**: provided by the configuration's `external-controller` and `secret`, for dashboards to connect to;
- **[Command line](cli.md)**: `concord run` runs standalone, `concord -t` validates the configuration.
