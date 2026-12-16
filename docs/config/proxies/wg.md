# WireGuard

## 简化写法

如果只有一个 peer，可以使用简化写法。

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  private-key: eCtXsJZ27+4PbhDkHnB923tkUn2Gj59wZw5wFA75MnU=
  server: 162.159.192.1
  port: 2480
  ip: 172.16.0.2
  ipv6: fd01:5ca1:ab1e:80fa:ab85:6eea:213f:f4a5
  public-key: Cr8hWlKvtDt7nrvf+f0brNQQzabAqrjfBvas9pmowjo=
  allowed-ips: ['0.0.0.0/0']
  # pre-shared-key: 31aIhAPwktDGpH4JDhA8GNvjFXEf/a6+UaQRyOAiyfM=
  # reserved: [209,98,59]  # 字符串格式也是合法的，如"U4An"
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
  #   version: 2                                        # 3 为 v3，其余为旧版
  #   jc: 5                                             # AmneziaWG v1.0+
  #   jmin: 500                                         # AmneziaWG v1.0+
  #   jmax: 501                                         # AmneziaWG v1.0+
  #   s1: 30                                            # AmneziaWG v1.0+
  #   s2: 40                                            # AmneziaWG v1.0+
  #   s3: 50                                            # AmneziaWG v1.5+
  #   s4: 8                                             # AmneziaWG v1.5+
  #   h1: 123456                                        # AmneziaWG v1.0/v1.5 仅支持单个数值；v2+ 还支持范围值
  #   h2: 67543                                         # AmneziaWG v1.0/v1.5 仅支持单个数值；v2+ 还支持范围值
  #   h3: 123123                                        # AmneziaWG v1.0/v1.5 仅支持单个数值；v2+ 还支持范围值
  #   h4: 32345                                         # AmneziaWG v1.0/v1.5 仅支持单个数值；v2+ 还支持范围值
  #   i1: <b 0xf6ab3267fa><b 0xf6ab><t><r 10>           # AmneziaWG v1.5+
  #   i2: <b 0xf6ab3267fa><r 100>                       # AmneziaWG v1.5+
  #   i3: ""                                            # AmneziaWG v1.5+
  #   i4: ""                                            # AmneziaWG v1.5+
  #   i5: ""                                            # AmneziaWG v1.5+
  #   j1: <b 0xffffffff><c><b 0xf6ab><t><r 10>          # 仅 AmneziaWG v1.5 支持（v2+ 已移除）
  #   j2: <c><b 0xf6ab><t><wt 1000>                     # 仅 AmneziaWG v1.5 支持（v2+ 已移除）
  #   j3: <t><b 0xf6ab><c><r 10>                        # 仅 AmneziaWG v1.5 支持（v2+ 已移除）
  #   itime: 60                                         # 仅 AmneziaWG v1.5 支持（v2+ 已移除）
  #   header-protection-key: >-                         # AmneziaWG v3+
  #     MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=
  #   content-padding-addition: 0-32                    # AmneziaWG v3+，当前不生效
  #   rekey-after-time: 120                             # AmneziaWG v3+，当前不生效
  #   rekey-timeout: 5                                  # AmneziaWG v3+，当前不生效
  #   reject-after-time: 180                            # AmneziaWG v3+，当前不生效
  #   keepalive-timeout: 10                             # AmneziaWG v3+，当前不生效
  #   max-handshake-attempts: 18                        # AmneziaWG v3+，当前不生效
  #   random-trailers: true                             # AmneziaWG v3.1+，仅作用于握手消息
  #   disable-cookies: true                             # AmneziaWG v3.1+，当前不生效

```

## 完整写法

完整写法可以指定多个 peer。

如果使用多个 peer，每一个 peer 必须填写 `allowed-ips` 并做区分；此时顶层的 `server`、`port`、`public-key`、`pre-shared-key` 不再生效（顶层 `reserved` 作为未填写 peer 的默认值），`private-key` 仍在顶层指定。

```{.yaml linenums="1"}
proxies:
- name: "wg"
  type: wireguard
  ip: 172.16.0.2
  ipv6: fd01:5ca1:ab1e:80fa:ab85:6eea:213f:f4a5
  private-key: eCtXsJZ27+4PbhDkHnB923tkUn2Gj59wZw5wFA75MnU=
  peers:
    - server: 162.159.192.1
      port: 2480
      public-key: Cr8hWlKvtDt7nrvf+f0brNQQzabAqrjfBvas9pmowjo=
      allowed-ips: ['0.0.0.0/0']
      # pre-shared-key: 31aIhAPwktDGpH4JDhA8GNvjFXEf/a6+UaQRyOAiyfM=
      # reserved: [209,98,59]  # 字符串格式也是合法的，如"U4An"
  udp: true
  # mtu: 1408
  # dialer-proxy: "ss1"  # 一个出站代理的标识。当值不为空时，将使用指定的 proxy/proxy-group 发出连接
  # remote-dns-resolve: true # 强制dns远程解析，默认值为false
  # dns: [ 1.1.1.1, 8.8.8.8 ] # 仅在remote-dns-resolve为true时生效
```

[通用字段](./index.md)

### ip

本机在 Wireguard 网络中使用的 IPv4 地址

### ipv6

可选字段，本机在 Wireguard 网络中使用的 IPv6 地址

### private-key

base64 编码的 Wireguard 客户端私钥

可以使用`wg genkey | tee privatekey | wg pubkey > publickey`命令生成一对可用的公私钥文件

### public-key

base64 编码的 Wireguard 服务端公钥

### allowed-ips

字符串数组。`peers` 写法中每个 peer 必须填写，限定经该 peer 转发的 IP 段；简化写法中由路由规则决定，一般可填 `['0.0.0.0/0']`

### pre-shared-key

可选字段，预共享密钥

### reserved

可选字段，Wireguard 协议保留字段的值，部分 WARP 节点需要使用

### persistent-keepalive

整数，单位为秒，默认 `0`（不发送）。定期发送保活数据包维持连接

### ip-stack

可选，IP 协议栈配置，映射。

#### ip-stack.congestion-controller

字符串，默认 `cubic`。隧道内 TCP 拥塞控制算法，可选 `cubic`/`reno`/`bbr`。

### mtu

整数。MTU，默认 `1408`，取值范围 1280–65495（超出时钳制到边界）

### refresh-server-ip-interval

整数，单位为秒，默认 `0`（不刷新）。定期重新解析 peer 的 `server` 域名并更新端点地址。

### amnezia-wg-option

映射。填写后启用 AmneziaWG 混淆，字段见上方示例注释：`version`、`jc`/`jmin`/`jmax`、`s1`–`s4`、`h1`–`h4`、`i1`–`i5`、`j1`–`j3`、`itime`、`header-protection-key` 等。v3 的 `content-padding-addition`、重协商/拒绝/保活/握手尝试次数等计时字段与 `disable-cookies` 当前不生效，`random-trailers` 仅作用于握手消息。

### remote-dns-resolve

布尔，默认 `false`。为 `true` 时目标域名经隧道内的 `dns` 服务器解析

### dns

字符串数组。`remote-dns-resolve: true` 时生效，远程解析使用的 DNS 服务器，仅接受普通 UDP/TCP 服务器（裸 IP、IP:端口或 `udp://`/`tcp://` 地址）

## 从 Wireguard 标准配置文件翻译

假设有如下 Wireguard 标准配置文件：

```ini
[Interface]
Address = <本机组网IP>
ListenPort = <本地监听端口>
PrivateKey = <本机私钥>
DNS = <使用的DNS>
MTU = <预设MTU>

[Peer]
AllowedIPs = <转发IP段>
Endpoint = <远端地址>:<远端端口>
PublicKey = <远端公钥>
```

对应的节点配置为：

```{.yaml linenums="1"}
- name: "wg"
  type: wireguard
  ip: <本机组网IP，IPv4往这里填>
  ipv6: <本机组网IP，IPv6往这里填>  # 没有v6地址直接删除
  private-key: <本机私钥>
  peers:
    - server: <远端地址>
      port: <远端端口>
      public-key: <远端公钥>
      allowed-ips: ['0.0.0.0/0']     # 分流由规则处理
      # reserved: [209,98,59]        # 如果需要自己填
  udp: true
  mtu: <预设MTU>               # 按需设置，不用直接删除
  remote-dns-resolve: true    # 按需设置，不用直接删除
  dns: <使用的DNS>             # 按需设置，不用直接删除
```
