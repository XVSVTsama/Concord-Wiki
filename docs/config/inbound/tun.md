# TUN

```{.yaml linenums="1"}
tun:
  enable: true
  device: utun0
  mtu: 9000
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - any:53
  route-address:
    - 0.0.0.0/1
    - 128.0.0.0/1
    - "::/1"
    - "8000::/1"
  route-exclude-address:
    - 192.168.0.0/16
    - fc00::/7
  # congestion-controller: cubic # cubic / reno / bbr，默认 cubic
  # udp-timeout: 300
  # disable-icmp-forwarding: false
  # include-interface: [eth0]
  # exclude-interface: [eth1]
  # include-uid: [0]
  # exclude-uid: [1000]
  # exclude-src-port: [53]
  # exclude-dst-port: [53]
```

TUN 需要平台要求的权限来创建设备和修改路由。
ICMP echo 会被转发，只有 echo 应答返回。

## enable

启用 TUN，默认 `false`。

## device

TUN 网卡名称，默认由系统分配。macOS 只能使用 `utun` 加数字，如 `utun0`。

## mtu

最大传输单元，默认 `9000`。

## auto-route

自动设置全局路由，将全局流量路由进入 TUN 网卡，默认 `true`。
启用后，桌面平台上 TUN 同时成为系统 DNS 解析器。

## auto-detect-interface

自动选择流量出口接口，默认 `true`。

## strict-route

启用 `auto-route` 时执行严格的路由规则，默认 `false`。

*在 Linux 中*：让 TUN 未承载的地址族不可达，防止地址泄漏。

*在 Windows 中*：添加防火墙规则，放行本进程与 TUN 接口流量，阻断其他接口的 53 端口；TUN 无 IPv6 地址时阻断 IPv6（邻居发现除外）。

*在 macOS 中*：不生效。

## dns-hijack

DNS 劫持列表，默认 `[0.0.0.0:53]`。
匹配到的连接（UDP 与 TCP）导入内部 [DNS](../dns/index.md) 模块处理。

每项为 `地址:端口`，`any:53` 表示任意地址的 53 端口。
可带协议前缀，如 `tcp://any:53`。前缀不改变劫持范围，UDP 与 TCP 都会被劫持。

* macOS / Windows 上发往局域网 DNS 服务器的请求经局域网接口直达，不进入 TUN，`dns-hijack` 不作用于它
* Android 私人 DNS 使用 DNS-over-TLS（853 端口），不经 `dns-hijack` 的 53 端口匹配

## route-address

启用 `auto-route` 时路由自定义网段而非默认路由。CIDR 列表。

## route-exclude-address

启用 `auto-route` 时排除自定义网段。CIDR 列表。

旧写法 `inet4-route-address`、`inet6-route-address`、`inet4-route-exclude-address`、`inet6-route-exclude-address` 仍可使用。
其条目会追加到对应的 `route-address` / `route-exclude-address` 列表中。

## congestion-controller

TUN 内部 TCP 拥塞控制算法，可选值 `cubic/reno/bbr`，默认 `cubic`。

## udp-timeout

UDP NAT 过期时间，单位秒，默认 `300`。

## disable-icmp-forwarding

禁用 ICMP 转发，默认 `false`。

## include-interface / exclude-interface

`include-interface` 限制被路由的接口，`exclude-interface` 排除路由的接口。
默认均不限制；`include-interface` 非空时 `exclude-interface` 被忽略。
仅 Linux 生效，并需要 `auto-route`。

## include-uid / exclude-uid

`include-uid` 只路由所列用户的流量，`exclude-uid` 排除所列用户。
默认均不限制。

!!! note ""
    UID 规则仅在 Linux 下被支持，并且需要 `auto-route`。

## exclude-src-port / exclude-dst-port

按来源或目标端口排除被 TUN 路由的流量。
端口号列表，默认均不限制。
仅 Linux 生效，并需要 `auto-route`。
