# 客户端与面板

Concord 本身是内核。桌面与移动端通过面板连接它，或由应用嵌入它。

## 面板

配置的 `external-controller` 与 `secret` 提供 Clash REST API，metacubexd、zashboard、yacd 等面板可按连接其他 Clash 内核的方式连接。字段见[全局配置](../config/general.md)，接口说明见 [Clash REST API](../api/clash-rest.md)。

## 嵌入应用

应用可以两种方式嵌入 Concord，并经 JSON-RPC 2.0 API 驱动（配置、连接、流量、日志与 DNS 查询，含取消与实时流）：

- 桌面端：把 Concord 作为子进程运行；
- Android：加载 `libconcord.so`。

FlClash 即以此方式构建。JSON-RPC 接口说明见 [JSON-RPC 2.0 API](../api/json-rpc.md)。
