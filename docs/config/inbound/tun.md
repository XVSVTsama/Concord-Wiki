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
  # include-mac-address: ["aa:bb:cc:dd:ee:ff"] # 仅桌面 Linux + auto-route + auto-redirect
  # exclude-mac-address: ["11:22:33:44:55:66"] # 优先于 include-mac-address
  # include-uid: [0]
  # exclude-uid: [1000]
  # exclude-src-port: [53]
  # exclude-dst-port: [53]
  # auto-redirect: false # 仅桌面 Linux，自动重定向 TCP，需 auto-route，默认 false
  # auto-redirect-input-mark: 8227 # 0x2023，0 使用默认
  # auto-redirect-output-mark: 8228 # 0x2024，0 使用默认
  # auto-redirect-iproute2-fallback-rule-index: 32768 # 0 使用默认
  # route-address-set: [cn] # ipcidr 规则提供者名，仅 nftables 模式
  # route-exclude-address-set: [private] # 排除的 ipcidr 规则提供者名
  # gso: false # Linux offload 始终启用，false 仅给出 info 提示
```

创建 TUN 设备并改写系统路由需要平台授予相应权限。
进入 TUN 的 ICMP echo 请求会被转发出去，但只把收到的 echo 应答返回给发起方。

## enable

是否打开 TUN，默认为 `false`。

## device

TUN 网卡的名称；不指定时由系统命名。macOS 只接受 `utun` 后接数字的名称，例如 `utun0`。在 Windows 上，适配器的 GUID 由名称推导，重启后继续沿用同一网络配置文件。

## mtu

TUN 使用的最大传输单元；不设置或写 `0` 时取 `9000`。

## auto-route

自动配置全局路由，让系统流量都进入 TUN 网卡，缺省为 `true`。
开启后，桌面平台的系统 DNS 也会改由 TUN 处理。
在未启用 IPv6 的 Linux 内核上，`auto-route` 的启停同样正常。

## auto-detect-interface

自动探测流量出站所用的接口，默认 `true`。

## strict-route

在 `auto-route` 生效时启用更严格的路由规则，缺省为 `false`。

*在 Linux 上*：对 TUN 没有地址的地址族设置不可达规则，避免流量从隧道之外的路径泄漏。

*在 Windows 上*：通过防火墙放行本进程和 TUN 接口的流量，阻断其他接口上的 53 端口；如果 TUN 没有 IPv6 地址，还会阻断 IPv6（邻居发现报文例外）。

*在 macOS 上*：不产生任何效果。

## dns-hijack

需要劫持的 DNS 目标列表，默认值是 `[0.0.0.0:53]`。
命中的连接无论是 UDP 还是 TCP，都会交给内部的 [DNS](../dns/index.md) 模块处理。

每一项写作 `地址:端口`，其中 `any:53` 表示任意地址的 53 端口。
条目可以带协议前缀，例如 `tcp://any:53`；前缀不缩小匹配范围，同一地址的 UDP 与 TCP 都会被劫持。

* 在 macOS 和 Windows 上，发往局域网 DNS 服务器的查询由局域网接口直接送出，不经过 TUN，所以 `dns-hijack` 匹配不到它
* Android 的私人 DNS 运行在 853 端口的 DNS-over-TLS 上，不会被只匹配 53 端口的 `dns-hijack` 捕获

## route-address

`auto-route` 开启时，用这份 CIDR 列表指定要路由的自定义网段，替代默认路由。

## route-exclude-address

`auto-route` 开启时，列表中的 CIDR 网段不会进入 TUN 路由。

`inet4-route-address`、`inet6-route-address`、`inet4-route-exclude-address` 与 `inet6-route-exclude-address` 也可使用，它们的内容会合并进对应的 `route-address` / `route-exclude-address`，而不是覆盖 `route-address` 字段。

## auto-redirect

只在桌面 Linux 上生效，默认关闭（`false`），且要求同时启用 `auto-route`。打开后，原本会被 TUN 捕获的 TCP 连接由内核重定向到核心的监听端口，再按原始目标地址路由，在 TUN 入站中表现为 `Redir` 流量；UDP 与 ICMP 依然走 TUN。

规则优先用 nftables 实现，存放在 `inet concord` 表里：内核支持属主表（Linux 5.12 及以上）时，进程退出后规则自动删除；不支持属主表的旧内核（如 5.10/5.11，会拒绝属主标志）会退回无属主表，并依赖后续清理。nftables 模式下，OpenWrt 的 fw4 通过 `/etc/nftables.d/0-concord-auto-redirect.nft` 在 `input` 与 `forward` 链放行该设备的进出流量，随后执行 `fw4 reload` 生效；Docker 则把放行规则插到 `DOCKER-USER` 链首，链被重建后会重新插入。

系统没有 nftables，或者环境变量 `DISABLE_NFTABLES` 为真时，改用 `iptables-restore` 创建 `concord-*` 链；此时 `iptables` 与 `iptables-restore` 必须位于 `/usr/sbin`、`/usr/bin`、`/sbin` 或 `/bin`。`route-address-set` 和 `route-exclude-address-set` 只有 nftables 后端支持。iptables 后端也会通过其 `concord-input` 与 `concord-forward` 链在 filter 表放行该设备的进出流量。若两个后端都不可用，或 iptables 拒绝了规则，TUN 仍会启动，只是不做重定向，并记录警告、不设置任何 mark。

iptables 规则、fw4 文件与 Docker 放行项不会随进程退出自动消失。TUN 正常停止时它们会被清除；若核心被杀死，它们会由下一个启动带 `auto-route` 的 TUN（不论是否启用 `auto-redirect`）的核心，或以 root 身份首次初始化的核心清除；其中 iptables 规则与 fw4 文件只有以 root 运行的核心才能清除。这两种入口也会删除同一网络命名空间中另一个仍在运行的核心的规则。在清理之前规则会一直保留：使用 iptables 后端时，被重定向的 TCP 和被劫持的 DNS 在核心再次启动前都会失败。

同一个网络命名空间只有一套 `auto-redirect` 规则（各后端名字固定），但第二个核心不会被检测为冲突：Linux 5.12 以下或使用 iptables 时，后启动核心的 TUN 会替换前一个核心的规则，任意一个停止都会删除这些规则；使用 nftables 且 Linux 5.12 及以上时，只要同名表仍由原属主持有，后启动核心的 TUN 就会启动失败。

## auto-redirect-input-mark

输入方向的 mark，缺省为 `0x2023`（即 8227）；写 `0` 时采用缺省值。它仅在 nftables 的 `auto-redirect` 同时配置了 `route-address-set` 或 `route-exclude-address-set` 时才会使用。补上默认值后，输入 mark 与输出 mark 不能相同，否则配置会被拒绝；在这种地址集合模式下，顶层 `routing-mark` 还必须是 `0` 或等于输出 mark，其他值同样会被拒绝。

## auto-redirect-output-mark

输出方向的 mark，缺省为 `0x2024`（即 8228）；写 `0` 时采用缺省值。核心自身发起的连接也会被打上这个 mark。其余约束与 `auto-redirect-input-mark` 相同。

## auto-redirect-iproute2-fallback-rule-index

iproute2 回退规则的序号，默认 `32768`；写 `0` 时沿用默认值。这个序号只在 nftables 的 mark 模式中使用。

## route-address-set

这是 `ipcidr` 类型规则提供者的名称列表，按书写顺序合并；只在桌面 Linux、开启 `auto-redirect` 且使用 nftables 时生效。只要它与 `route-exclude-address-set` 有一个非空，捕获范围就改由 nftables 决定，并用 mark 标记进入 TUN 的包，TUN 自身的策略路由不再决定范围。列表里的名字找不到对应提供者时配置会被拒绝；`behavior` 不是 `ipcidr` 的提供者不会贡献网段；提供者内容更新后会立即作用于运行中的 TUN。如果某个地址族在 `route-address-set` 中没有任何网段，该地址族的全部流量都会进入重定向。

## route-exclude-address-set

另一个 `ipcidr` 规则提供者名称列表，这里给出的网段不会被重定向；生效条件以及进入 mark 模式的规则都与 `route-address-set` 相同。

## congestion-controller

TUN 内部 TCP 栈的拥塞控制算法，可填 `cubic`、`reno` 或 `bbr`，缺省为 `cubic`。

## udp-timeout

UDP NAT 条目的过期时间，单位为秒，默认 `300`。该项只设置 TUN 自身 UDP 栈的 NAT 条目；出站 UDP 流的空闲保留时间不能由配置修改：首包是 DTLS 记录或被 QUIC 嗅探识别的流为 30 秒，其余按目标端口，53、123、3478 为 10 秒，443 为 30 秒，其他端口为 5 分钟。多个流共享同一出站会话时，会话保留其中最长的时间。

## disable-icmp-forwarding

设为 `true` 时禁用 ICMP 转发；默认 `false`。

## gso

在 Linux 上，只要设备支持 offload，核心就会一直启用，与 `gso` 无关。因此写 `gso: false` 只会产生一条 `info` 提示，说明 offload 仍然是开启的；其他平台没有 offload。

## include-interface

只路由从给定接口进入的流量。默认不做限制；该设置仅 Linux 生效，并且要求开启 `auto-route`。

## exclude-interface

让给定接口的流量不进入 TUN 路由。默认不排除任何接口；如果 `include-interface` 非空，本字段会被忽略。仅在 Linux 生效，并要求 `auto-route`。

## include-mac-address

按来源 MAC 地址筛选 `auto-redirect` 的重定向规则：只有来自列表中以太网源地址的包才进入重定向规则。默认空列表，不做筛选。

仅在桌面 Linux 上、且 `tun.enable: true`、`auto-route: true`、`auto-redirect: true` 时生效并解析列表；此时非列表值或无法解析的 MAC 地址会导致加载失败。过滤作用于 PREROUTING 链，包括 DNS 重定向，不改变本地发出流量与策略路由。`exclude-mac-address` 优先于本字段。

每项可写为冒号或连字符分隔的十六进制对（`aa:bb:cc:dd:ee:ff`）、点分隔的四位十六进制组（`aabb.ccdd.eeff`），或不带分隔符的纯十六进制串，按 6、8 或 20 字节解析，其中只有 6 字节地址参与过滤。合法的 8 字节和 20 字节地址被跳过并记录警告；本字段因此不含任何 6 字节地址时，捕获范围比配置更宽并另行告警。不满足生效条件时，非空字符串列表按警告忽略；iptables 回退为普通 TUN 时，同样告警过滤未生效、捕获范围更宽。

## exclude-mac-address

按来源 MAC 地址排除 `auto-redirect` 的重定向规则：来自列表中以太网源地址的包不进入重定向规则。默认空列表，不排除任何地址，优先级高于 `include-mac-address`。

生效平台、地址格式、PREROUTING 作用范围与告警行为同 `include-mac-address`；未生效时同样以警告提示过滤未启用。

## include-uid

只路由属于指定 UID 的进程流量。默认不限制；只有 Linux 支持，并需要开启 `auto-route`。

## exclude-uid

把指定 UID 的进程流量排除在路由之外。默认不限制；仅 Linux 支持，且需要 `auto-route`。

## exclude-src-port

列表中的来源端口不交给 TUN 路由。默认不限制；仅 Linux 生效，并且需要 `auto-route`。

## exclude-dst-port

列表中的目标端口不交给 TUN 路由。默认不限制；仅 Linux 生效，并且需要 `auto-route`。
