---
description: "外部控制 API 的策略组、代理、延迟测试与代理集合端点。"
---

# 策略组与代理

## 策略组

### GET /group

返回 `{"proxies": [...]}`，每一项是一个策略组对象。

### GET /group/:name

返回指定策略组对象，字段同 `/proxies` 中的策略组；不存在返回 `404`。

### GET /group/:name/delay

测试策略组内的节点与策略组，并在测试前清除该组的固定选择。

查询参数：`url`（可选）、`timeout`（必填，毫秒）、`expected`（可选，期望 HTTP 状态码，支持 `200/204`、`200-299` 写法）。返回以节点名为键、延迟毫秒数为值的对象；没有任何成员成功时返回 `504`。

## 代理与节点

### GET /proxies

返回 `{"proxies": {"名称": 对象}}`，包含所有代理与策略组。每个条目包含公共字段：

| 字段 | 说明 |
|---|---|
| `name`、`type` | 名称与类型 |
| `udp`、`uot`、`xudp`、`tfo`、`mptcp`、`smux` | 传输能力开关 |
| `alive` | 当前是否存活 |
| `history` | 延迟历史，每项为 `{time, delay}` |
| `extra` | 按测试 URL 分组的延迟历史 |
| `interface`、`routing-mark`、`provider-name`、`dialer-proxy` | 绑定与来源信息 |

策略组还包含 `now`、`all`、`testUrl`、`hidden`、`icon`、`emptyFallback`；适用的组还带 `expectedStatus` 与 `fixed`。

### GET /proxies/:name

返回单个代理或策略组对象；不存在返回 `404`。

### PUT /proxies/:name

选择策略组成员，请求体 `{"name": "节点或策略组名"}`。成功返回 `204`；组不存在返回 `404`，组不可选择或成员不存在返回 `400`。

### DELETE /proxies/:name

清除策略组的固定选择。成功返回 `204`；组不存在返回 `404`，该组不支持固定选择时返回 `400`。

### GET /proxies/:name/delay

测试单个代理的延迟。查询参数为 `url`、`timeout`、`expected`（含义同策略组延迟）。成功返回 `{"delay": 毫秒}`；超时返回 `504`，其他失败返回 `503`。

## 代理集合

### 获取代理集合列表

`GET /providers/proxies`

返回 `{"providers": {"名称": 对象}}`。每个代理集合包含 `name`、`type`、`vehicleType`、`proxies`、`testUrl`、`expectedStatus`、`updatedAt`，有订阅信息时包含 `subscriptionInfo`。列表包含 `default`，表示当前配置自身的节点与策略组。

### 获取单个代理集合

`GET /providers/proxies/:name`

返回单个代理集合；不存在返回 `404`。

### 更新代理集合

`PUT /providers/proxies/:name`

触发代理集合更新。成功返回 `204`；失败返回 `503` 并带错误信息。

### 代理集合健康检查

`GET /providers/proxies/:name/healthcheck`

触发代理集合健康检查，返回 `204`。

### 获取集合成员

`GET /providers/proxies/:name/:proxy`

返回集合内单个节点的对象；找不到返回 `404`。

### 集合成员健康检查

`GET /providers/proxies/:name/:proxy/healthcheck`

测试集合内单个节点的延迟，查询参数与单个代理延迟相同；成功返回 `{"delay": 毫秒}`。

`name` 为 `default` 时提供只读视图；对它调用 `PUT` 或顶层健康检查返回 `204` 且不执行操作，成员延迟检查仍可使用。
