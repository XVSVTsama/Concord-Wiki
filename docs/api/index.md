---
description: "Concord API：JSON-RPC 2.0 嵌入接口、Clash REST API 与 concord 命令行。"
---

# API

Concord 提供三组控制接口：

- **[JSON-RPC 2.0 API](json-rpc.md)**：供宿主应用嵌入驱动，方法与类型由 `schema/api.json` 描述；
- **[Clash REST API](clash-rest.md)**：由配置的 `external-controller` 与 `secret` 提供，供面板连接；
- **[命令行](cli.md)**：`concord run` 独立运行，`concord -t` 校验配置。
