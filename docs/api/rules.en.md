---
description: "External control API endpoints for rules, rule disabling, and rule providers."
---

# Rules and Rule Providers

## GET /rules

Returns `{"rules": [...]}` in match order. Each item contains:

| Field | Meaning |
|---|---|
| `index` | Rule index |
| `type`, `payload`, `proxy` | Rule type, payload, and target |
| `size` | Always `-1` |
| `extra.disabled` | Whether the rule is disabled |
| `extra.hitCount`, `extra.missCount` | Hit and miss counts |
| `extra.hitAt`, `extra.missAt` | Last hit and miss time in UTC, whole-second precision |

## PATCH /rules/disable

Disables or enables rules. The body maps rule indexes to booleans or `null`:

```json
{"0": true, "2": false, "5": null}
```

`true` disables; `false` or `null` restores. Negative and out-of-range indexes are ignored; an invalid body or value type returns `400`. Success returns `204`. Disabled state resets after configuration reload or core restart.

## GET /providers/rules

Returns `{"providers": {"name": object}}`. Each rule provider contains `behavior`, `format`, `name`, `ruleCount`, `type`, `vehicleType`, and `updatedAt`.

## PUT /providers/rules/:name

Updates a rule provider. Returns `204` on success, `404` when missing, and `503` with an error message on failure.
