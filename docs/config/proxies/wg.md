# WireGuard

## peer



```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  private-key: <客户端私钥，base64>
  server: wg.example.com
  port: 51820
  ip: 10.0.0.2
  ipv6: fd00::2
  public-key: <服务端公钥，base64>
  # pre-shared-key: <预共享密钥，base64>
  # reserved: [1, 2, 3]  # 字符串格式也是合法的
  # persistent-keepalive: 0
  # ip-stack:
  #   congestion-controller: cubic
  # refresh-server-ip-interval: 0
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
  # 如果存在则开启AmneziaWG功能
  # amnezia-wg-option:
  #   version: 3        # 3 为 V3，其余为 Legacy，只分两档
  #   jc: 5
  #   jmin: 500
  #   jmax: 501
  #   s1: 30
  #   s2: 40
  #   s3: 50
  #   s4: 8
  #   h1: 123456        # 单值或范围，如 123456-123999
  #   h2: 67543
  #   h3: 123123
  #   h4: 32345
  #   i1: <b 0xf6ab3267fa><b 0xf6ab><t><r 10>
  #   i2: <b 0xf6ab3267fa><r 100>
  #   i3: ""
  #   i4: ""
  #   i5: ""
  #   j1: <b 0xffffffff><c><b 0xf6ab><t><r 10>  # Legacy
  #   j2: <c><b 0xf6ab><t><wt 1000>             # Legacy
  #   j3: <t><b 0xf6ab><c><r 10>                # Legacy
  #   itime: 60                                 # Legacy
  #   header-protection-key: <base64，32 字节>  # V3
  #   content-padding-addition: "0-100"         # V3
  #   rekey-after-time: "100-120"               # V3
  #   rekey-timeout: "5-10"                     # V3
  #   reject-after-time: "170-190"              # V3
  #   keepalive-timeout: "10-20"                # V3
  #   max-handshake-attempts: "15-20"           # V3
  #   random-trailers: true                     # V3
  #   disable-cookies: true                     # V3

```

## peers



当需要配置多个 peer 时，每个 peer 都必须填写 `allowed-ips`，且彼此要能区分。这种情况下，顶层的 `server`、`port`、`public-key`、`pre-shared-key` 都会被忽略。

顶层设置的 `reserved` 会作为那些自身未填写 `reserved` 的 peer 的默认值；`private-key` 仍然只在顶层指定。

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  ip: 10.0.0.2
  ipv6: fd00::2
  private-key: <客户端私钥，base64>
  peers:
    - server: wg.example.com
      port: 51820
      public-key: <服务端公钥，base64>
      allowed-ips: ['0.0.0.0/0']
      # pre-shared-key: <预共享密钥，base64>
      # reserved: [1, 2, 3]  # 字符串格式也是合法的
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
```

[通用字段](./index.md)

### ip

本机在 WireGuard 网络内使用的 IPv4 地址。

### ipv6

本机在 WireGuard 网络内使用的 IPv6 地址。

### private-key

客户端所用的 WireGuard 私钥，以 base64 编码给出。

### public-key

base64 编码的服务端 WireGuard 公钥。

### allowed-ips

限定哪些 IP 段可经该 peer 转发（字符串数组）。使用 `peers` 写法时每个 peer 都必须填写；简化写法不在顶层配置 `allowed-ips`，路由交由规则决定。

### pre-shared-key

双方预先约定的共享密钥。

### reserved

WireGuard 报文保留字段的取值，部分 WARP 节点需要设置。

### persistent-keepalive

定时发送保活包以维持连接，单位为秒，默认 `0`（不发送）。

### ip-stack

IP 协议栈相关配置。

#### ip-stack.congestion-controller

隧道内 TCP 使用的拥塞控制算法，可选 `cubic`、`reno`、`bbr`，默认 `cubic`；填写 `bbr3` 时实际按 `cubic` 执行。

### mtu

隧道的 MTU，默认 `1408`，允许范围为 1280–65495，越界值会被夹到边界。

### refresh-server-ip-interval

每隔多少秒重新解析一次 peer 的 `server` 域名并刷新端点地址，默认 `0` 秒（不刷新）。

### amnezia-wg-option

把 `version` 设为 `3` 时使用 V3，其余取值都走 Legacy，仅分这两档。具体字段见上方示例：`jc`、`jmin`、`jmax`、`s1`–`s4`、`h1`–`h4`、`i1`–`i5` 在两档中都存在；`j1`–`j3` 和 `itime` 只属于 Legacy，V3 没有这些字段；`header-protection-key`、`content-padding-addition`、`rekey-after-time`、`rekey-timeout`、`reject-after-time`、`keepalive-timeout`、`max-handshake-attempts`、`random-trailers`、`disable-cookies` 则属于 V3。若这些参数没有改变实际线格式，节点会按普通 WireGuard 运行。

### remote-dns-resolve

启用后，目标域名改由隧道内的 `dns` 服务器解析，默认关闭。

### dns

远程解析使用的 DNS 服务器（字符串数组），在 `remote-dns-resolve: true` 时生效。

只接受普通 UDP/TCP 服务器地址（裸 IP、`IP:端口`，以及 `udp://`、`tcp://` 形式的地址）；其他条目会被跳过并给出警告，没有剩余可用服务器时节点会被拒绝。
