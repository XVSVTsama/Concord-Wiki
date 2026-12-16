---
description: "Concord 入站配置：代理端口、TUN 与 listeners 协议服务端如何接收流量。"
---

# 入站配置

Concord 通过代理端口、TUN 和 Listeners 接收流量。入站是否能从公网访问取决于监听地址、系统路由和防火墙配置。

`listeners`、`tunnels` 和下文的快捷入口由宿主启动和停止。
使用 `concord run` 独立运行时，启动时即打开。

Android 上，配置中的 1–1023 特权端口会被跳过。

## 配置方式

### 代理端口

顶层的 `port`、`socks-port`、`mixed-port`、`redir-port` 和 `tproxy-port` 
参阅[代理端口](./port.md)。

### TUN

顶层 `tun` 配置用于接管系统流量，参阅 [TUN](./tun.md)。

### Listeners

`listeners` 可以同时创建多个入站。每个入站可单独设置类型、监听地址、端口和 `rule`、`proxy` 等通用字段。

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

参阅 [Listener 通用字段](./listeners/index.md)。

`listen: 0.0.0.0` 会监听所有网络接口。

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

顶层 `tunnels` 是端口转发，参阅 [Tunnel](../tunnels.md)。

## 快捷入口 {#shortcuts}

`ss-config`、`vmess-config` 和 `tuic-server` 可用于快速创建对应入站，传入流量与其他入站一样按照配置的 `mode` 处理。

### ss-config / vmess-config

`ss-config` 和 `vmess-config` 的格式为 `scheme://用户:密钥@监听地址:端口`。监听地址可写多个，以逗号分隔。

`ss-config` 的用户为加密方法，密钥为密码。`vmess-config` 的用户为用户名，密钥为 UUID。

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


`tuic-server` 字段：`enable`、`listen`、`token`、`users`、`certificate`、`private-key`、`congestion-controller`、`cwnd`、`max-idle-time`、`authentication-timeout`、`alpn`、`max-udp-relay-packet-size`。
`client-auth-type`、`client-auth-cert`、`bbr-profile`、`mux-option` 不在其中；`enable: true` 且 `ech-key` 非空时 `tuic-server` 被跳过。

`enable` 为 `false` 或未填写时不打开。

