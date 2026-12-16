# 预置出站

以下名称无需在 `proxies` 中定义即可在规则和策略组中使用。

## DIRECT

直连，数据直接出站。

## REJECT

拒绝，拦截数据出站。

## REJECT-DROP

拒绝，静默抛弃请求。

## REJECT-NO-DROP

拒绝，行为同 `REJECT`。

## REJECT-TINYGIF / REJECT-IMG

拒绝；经 MITM 处理的 HTTP 请求以一张极小的 GIF 图片作为响应体。

## REJECT-DICT

拒绝；经 MITM 处理的 HTTP 请求以空 JSON 对象 `{}` 作为响应体。

## REJECT-ARRAY

拒绝；经 MITM 处理的 HTTP 请求以空 JSON 数组 `[]` 作为响应体。

## REJECT-200 / REJECT-VIDEO

拒绝；经 MITM 处理的 HTTP 请求以状态码 200 的空响应作答。

## PASS

绕过。匹配到 `PASS` 时视为已命中出站并跳过当前命中的规则分支，继续匹配后续规则。

若在 `SUB-RULE` 中命中 `PASS`，会跳出当前子规则并回到主规则继续匹配，不会继续匹配同一 `sub-rules` 内的后续规则。

## PASS-RULE

绕过。与 `PASS` 类似，区别是：在 `SUB-RULE` 中命中 `PASS-RULE` 时不会跳出子规则，仅跳过当前命中规则分支，继续在 `sub-rules` 中向后匹配规则。

## COMPATIBLE

兼容出站，在策略组筛选不出节点时出现，等效 `DIRECT`。

## GLOBAL

全局策略组，包含全部出站与策略组，由 `global` 模式使用。

## TAILSCALE

启用 `mesh.tailscale` 后出现的出站，流量经加入的 tailnet 发出。配置见 [mesh](../mesh.md) 一节；未启用时该名称不存在。
