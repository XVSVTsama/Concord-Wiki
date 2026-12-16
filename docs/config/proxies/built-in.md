# 预置出站

以下名称无需在 `proxies` 中定义，可直接在规则和策略组中使用。`direct`、`reject` 也可写在 `proxies` 中，见[通用字段](./index.md#节点类型)。

## DIRECT

直连，数据直接出站。

## REJECT

拒绝，拦截数据出站。

## REJECT-DROP

拒绝。与 `REJECT` 不同，该策略将静默抛弃请求。

以下七个 REJECT 变体源自 Surge 与 Loon 的策略名。普通连接上与 `REJECT` 一样拒绝；MITM 拦截的 HTTP 请求按名字回答对应内容。`REJECT-IMG` 是 Loon 对 `REJECT-TINYGIF` 的叫法，`REJECT-VIDEO` 是 Loon 对 `REJECT-200` 的叫法。

## <span class="concord-new-field">REJECT-NO-DROP</span> <span class="concord-new-badge">✦ Concord 新增</span> {#reject-no-drop}

拒绝，行为与 `REJECT` 相同。

## <span class="concord-new-field">REJECT-TINYGIF / REJECT-IMG</span> <span class="concord-new-badge">✦ Concord 新增</span> {#reject-tinygif-reject-img}

拒绝，MITM 的 HTTP 请求返回一张极小的 GIF 图片。

## <span class="concord-new-field">REJECT-DICT</span> <span class="concord-new-badge">✦ Concord 新增</span> {#reject-dict}

拒绝，MITM 的 HTTP 请求返回空 JSON 对象 `{}`。

## <span class="concord-new-field">REJECT-ARRAY</span> <span class="concord-new-badge">✦ Concord 新增</span> {#reject-array}

拒绝，MITM 的 HTTP 请求返回空 JSON 数组 `[]`。

## <span class="concord-new-field">REJECT-200 / REJECT-VIDEO</span> <span class="concord-new-badge">✦ Concord 新增</span> {#reject-200-reject-video}

拒绝，MITM 的 HTTP 请求返回状态码 200 的空响应。

## PASS

绕过。匹配到 `PASS` 时，会将其视为已命中出站并跳过当前命中的规则分支，继续匹配后续规则。

若在 `SUB-RULE` 中命中 `PASS`，会跳出当前子规则并回到主规则继续匹配，不会继续匹配同一 `sub-rules` 内的后续规则。

## PASS-RULE

绕过。与 `PASS` 类似，区别是：在 `SUB-RULE` 中命中 `PASS-RULE` 时不会跳出子规则，仅跳过当前命中规则分支，继续在 `sub-rules` 中向后匹配规则。在主规则中命中时按 `REJECT` 处理。

## COMPATIBLE

兼容，在策略组筛选不出节点时出现，等效 `DIRECT`。

## GLOBAL

全局策略组，包含全部出站与策略组，由 `global` 模式使用。

## <span class="concord-new-field">TAILSCALE</span> <span class="concord-new-badge">✦ Concord 架构</span> {#tailscale}

启用 `mesh.tailscale` 后出现，流量经加入的 tailnet 发出，配置见 [mesh](../mesh/tailscale.md)。未启用时该名称不存在。
