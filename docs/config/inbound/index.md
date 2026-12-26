---
description: "Concord 入站配置：代理端口、TUN 与 listeners 协议服务端如何接收流量。"
---

# 入站配置

Concord 的入站入口分为代理端口、TUN 与 Listeners 三类。某个入口能否从外部网络访问，取决于它的监听地址、系统路由和防火墙配置。

`listeners`、`tunnels` 以及后文的快捷入口都由宿主负责启动和停止；以独立进程运行时，这些入口会在启动后立即打开。

在 Android 上，配置中的 1–1023 特权端口会被跳过，不会尝试监听。

## 顶层入口

### 代理端口

顶层的 `port`、`socks-port`、`mixed-port`、`redir-port` 和 `tproxy-port` 声明固定代理端口；具体行为见[代理端口](./port.md)。

### TUN

顶层 `tun` 声明虚拟网卡入站，见 [TUN](./tun.md)。

### Listeners

`listeners` 可以一次声明多个入站。每个入站都能单独指定协议类型、监听地址和端口，也可以使用 `rule`、`proxy` 等通用字段。

```{.yaml linenums="1"}
listeners:
  - name: socks5-in-1
    type: socks
    port: 10808
    # listen: 0.0.0.0 # 默认监听所有地址
    # rule: sub-rule-name1 # 指定子规则，为空时使用 rules
    # proxy: proxy # 不为空时直接将该入站流量交由指定出站处理
    # udp: false # 默认 true
```

这些通用字段的含义见 [Listener 通用字段](./listeners/index.md)。

## Listener 类型 {#listener-types}

### [HTTP](./listeners/http.md)

### [SOCKS](./listeners/socks.md)

### [Mixed](./listeners/mixed.md)

### [Redirect](./listeners/redirect.md)

### [TProxy](./listeners/tproxy.md)

### [Tunnel](./listeners/tunnel.md)

### [Shadowsocks](./listeners/ss.md)

### [VMess](./listeners/vmess.md)

### [VLESS](./listeners/vless.md)

### [Trojan](./listeners/trojan.md)

### [AnyTLS](./listeners/anytls.md)

### [Snell](./listeners/snell.md)

### [Mieru](./listeners/mieru.md)

### [TUIC v4](./listeners/tuic-v4.md)

### [TUIC v5](./listeners/tuic-v5.md)

### [Hysteria2](./listeners/hysteria2.md)

### [Hysteria2 Realm](./listeners/hysteria2-realm.md)

### [ShadowQUIC](./listeners/shadowquic.md)

顶层的 `tunnels` 用来定义端口转发，详见 [Tunnel](../tunnels.md)。

## 快捷入口 {#shortcuts}

`ss-config`、`vmess-config` 和 `tuic-server` 提供一种更短的写法来创建对应的入站；进入这些入口的流量会和其他入站一样按配置的 `mode` 处理。

### ss-config

`ss-config` 接受的是一行 URL，形如 `scheme://用户:密钥@监听地址:端口`。`@` 后的监听地址可以逗号分隔成多个；写法中的“用户”实际是加密方法，“密钥”则是密码。

### vmess-config

`vmess-config` 使用同样的 URL 形式 `scheme://用户:密钥@监听地址:端口`，监听地址同样可以用逗号写成多个；这里“用户”是用户名，“密钥”是 UUID。

```{.yaml linenums="1"}
ss-config: ss://2022-blake3-aes-256-gcm:vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg=@:23456
vmess-config: vmess://1:9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68@:12345

tuic-server:
  enable: true
  listen: 127.0.0.1:10443 # 可写多个地址，以逗号分隔
  token: # TUIC v4
    - TOKEN
  # users: # TUIC v5，可与 token 同时配置
  #   00000000-0000-0000-0000-000000000000: PASSWORD-0
  #   00000000-0000-0000-0000-000000000001: PASSWORD-1
  certificate: ./server.crt
  private-key: ./server.key
  congestion-controller: bbr
  # cwnd: 0 # BBR 初始拥塞窗口（包数），0 表示使用默认值 32
  max-idle-time: 15000
  authentication-timeout: 1000
  alpn:
    - h3
  max-udp-relay-packet-size: 1500
```
### tuic-server


`tuic-server` 支持的字段有 `enable`、`listen`、`token`、`users`、`certificate`、`private-key`、`congestion-controller`、`cwnd`、`max-idle-time`、`authentication-timeout`、`alpn` 与 `max-udp-relay-packet-size`。
它不接受 `client-auth-type`、`client-auth-cert`、`bbr-profile` 和 `mux-option`；此外，如果 `enable: true` 而 `ech-key` 非空，整个 `tuic-server` 入口会被跳过。

只有 `enable: true` 时才会创建这个入口；`enable` 为 `false` 或缺省时保持关闭。
