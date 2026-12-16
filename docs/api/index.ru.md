---
description: "API Concord: встраиваемый интерфейс JSON-RPC 2.0, Clash REST API и командная строка concord."
---

# API

Concord предоставляет три набора интерфейсов управления:

- **[JSON-RPC 2.0 API](json-rpc.md)**: для управления из встраивающего приложения-хоста; методы и типы описываются в `schema/api.json`;
- **[Clash REST API](clash-rest.md)**: предоставляется параметрами конфигурации `external-controller` и `secret`, для подключения панелей управления;
- **[Командная строка](cli.md)**: `concord run` — автономный запуск, `concord -t` — проверка конфигурации.
