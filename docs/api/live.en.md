---
description: "External control API live streams for logs, traffic, and memory."
---

# Live Information

`/logs`, `/traffic`, and `/memory` push continuously and support GET and WebSocket:

- Over plain HTTP they return a chunked response with one JSON value per line;
- Over WebSocket each text message is one JSON value.

## /logs

Streams live logs.

| Parameter | Meaning |
|---|---|
| `level` | `debug`, `info`, `warning`, `error`, or `silent`; default `info`; invalid values return `400` |
| `format` | `structured` selects structured log lines |

Standard fields: `type` (log level) and `payload` (text). Structured fields: `time` (local time, `HH:MM:SS`), `level` (`warn` for warning), `message`, and `fields`.

## /traffic

Streams traffic once per second:

| Field | Meaning |
|---|---|
| `up`, `down` | Current upload and download rate in bytes per second |
| `upTotal`, `downTotal` | Total uploaded and downloaded bytes |

## /memory

Streams memory usage once per second:

| Field | Meaning |
|---|---|
| `inuse` | Current memory usage in bytes |
| `oslimit` | Always `0` |
