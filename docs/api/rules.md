---
description: "外部控制 API 的规则、规则禁用与规则集合端点。"
---

# 规则与规则集合

## GET /rules

返回 `{"rules": [...]}`，按匹配顺序排列。每项包含：

| 字段 | 说明 |
|---|---|
| `index` | 规则下标 |
| `type`、`payload`、`proxy` | 规则类型、内容与目标 |
| `size` | 固定为 `-1` |
| `extra.disabled` | 是否被禁用 |
| `extra.hitCount`、`extra.missCount` | 命中与未命中次数 |
| `extra.hitAt`、`extra.missAt` | 最近命中与未命中的 UTC 时间（整秒精度） |

## PATCH /rules/disable

禁用或启用规则。请求体为以规则下标为键、布尔值或 `null` 为值的对象：

```json
{"0": true, "2": false, "5": null}
```

`true` 禁用，`false` 或 `null` 恢复。负数与越界下标被忽略；请求体格式或值类型错误返回 `400`。成功返回 `204`。禁用状态在配置重载或内核重启后重置。

## GET /providers/rules

返回 `{"providers": {"名称": 对象}}`。每个规则集合包含 `behavior`、`format`、`name`、`ruleCount`、`type`、`vehicleType` 与 `updatedAt`。

## PUT /providers/rules/:name

更新规则集合。成功返回 `204`；集合不存在返回 `404`；更新失败返回 `503` 并带错误信息。
