# <span class="concord-new-title">IP 重写</span> {#ip-rewrite}

`[IP Rewrite]` 在 IP 层处理进入 Surge VIF 的数据包，根据目标地址拒绝或丢弃数据包。它发生在 TCP/UDP 栈、规则和策略之前，因此不会生成请求记录。

```text
[IP Rewrite]
203.0.113.0/24 = reject
2001:db8::/32 = drop
```

条目从上到下匹配，第一条命中生效；支持 IPv4 和 IPv6。此段只对 Surge VIF（增强模式或网关模式）有效，发送到 Surge 代理服务器的请求不受影响。

## `reject`
#reject

TCP 连接返回 RST，其他数据包返回 ICMP administratively prohibited，使连接立即失败。

## `drop`
#drop

静默丢弃数据包。

确保目标地址实际经过 Surge VIF；如果被 `tun-excluded-routes` 或本地路由排除，需要在 `[General]` 中加入合适的 `tun-included-routes`。