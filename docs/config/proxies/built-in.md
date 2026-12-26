# 预置出站

规则和策略组可以直接引用下列内置名称，不必先在 `proxies` 中声明。`direct` 或 `reject` 节点也可以在 `proxies` 中显式定义，写法见[通用字段](./index.md#节点类型)。

## DIRECT

流量不经过代理，由本机直接送出。

## REJECT

终止连接，不再向目标发送数据。

## REJECT-DROP

同样拒绝连接，但采取静默丢弃的方式，不向发起方给出任何回应。

对普通 TCP 连接，请求会无响应地保持 60 秒，随后关闭；在 MITM 逐请求路由场景下则立即丢弃，不返回任何应答。

## REJECT-NO-DROP {#reject-no-drop}

与 `REJECT` 效果一致，拒绝流量。

## REJECT-TINYGIF {#reject-tinygif-reject-img}

拒绝请求；在 MITM 中拦截到的 HTTP 请求会得到一张内容极小的 GIF 图片。

## REJECT-IMG

`REJECT-IMG` 与 `REJECT-TINYGIF` 等价，是 Loon 配置中采用的名称。行为同样是拒绝请求，并在 MITM 下为 HTTP 请求返回极小的 GIF 图片。

## REJECT-DICT {#reject-dict}

拒绝请求；MITM 中的 HTTP 请求将收到空 JSON 对象 `{}`。

## REJECT-ARRAY {#reject-array}

拒绝请求；MITM 中的 HTTP 请求会收到空 JSON 数组 `[]`。

## REJECT-200 {#reject-200-reject-video}

拒绝请求；MITM 中的 HTTP 请求会得到状态码为 200 的空响应。

## REJECT-VIDEO

`REJECT-VIDEO` 即 Loon 名称的 `REJECT-200`，二者等价；在 MITM 下返回 200 空响应以拒绝 HTTP 请求。

## PASS

绕过匹配。命中 `PASS` 后，它会被当作一个已确定的出站选择，当前规则分支随即跳过，后续规则继续参与匹配。

在 `SUB-RULE` 中命中 `PASS` 时，不仅结束当前子规则，还会返回主规则继续匹配；同一 `sub-rules` 中排在后面的规则不再执行。

## PASS-RULE

同样用于绕过。与 `PASS` 的差异在于子规则中的表现：`SUB-RULE` 内命中 `PASS-RULE` 只跳过当前命中的规则分支，不会退出子规则，后续 `sub-rules` 仍会继续匹配。若在主规则中命中，则等同于 `REJECT`。

## COMPATIBLE

策略组无法筛选出任何节点时使用的兼容项，效果等同于 `DIRECT`。

## GLOBAL

由内核维护的全局策略组，汇集所有出站与策略组，供 `global` 模式选用。

## TAILSCALE {#tailscale}

仅在开启 `mesh.tailscale` 后可用，流量从已加入的 tailnet 发出；配置方式见 [mesh](../mesh/tailscale.md)。
