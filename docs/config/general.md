---
description: "Concord 全局配置：入站端口、局域网与认证、运行模式、外部控制、Geo 数据与内存看门狗等顶层字段。"
---

# 全局配置

## 入站端口

各代理入站的监听端口，默认均为 `0`（关闭该监听）。端口细节见[代理端口](inbound/port.md)。

```{.yaml linenums="1"}
mixed-port: 7890   # HTTP 与 SOCKS 混合端口
port: 7891         # HTTP 代理端口
socks-port: 7892   # SOCKS 代理端口
redir-port: 7893   # redirect 入站端口
tproxy-port: 7894  # TProxy 入站端口
```

## allow-lan

允许其他设备经过 Concord 的[代理端口](inbound/port.md)访问互联网，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
allow-lan: true
```

### bind-address

绑定地址，默认 `"*"`。当 `allow-lan` 为 `true` 时，其他设备通过此地址访问；当 `allow-lan` 为 `false` 时仅使用回环地址，此字段不生效。

***`"*"`*** 绑定所有 IP 地址

***`192.168.31.31`*** 绑定单个 IPv4 地址

***`[aaaa::a8aa:ff:fe09:57d8]`*** 绑定单个 IPv6 地址

```{.yaml linenums="1"}
bind-address: "*"
```

### lan-allowed-ips

允许连接的源 IP 地址段，对代理端口连接恒检查，`allow-lan: false` 时回环连接同样受限。

默认值为 `0.0.0.0/0` 和 `::/0`。写为空列表时，任何地址（含回环）都不能连接。

```{.yaml linenums="1"}
lan-allowed-ips:
- 0.0.0.0/0
- ::/0
```

### lan-disallowed-ips

禁止连接的 IP 地址段，黑名单优先级高于白名单，默认值为空。

```{.yaml linenums="1"}
lan-disallowed-ips:
- 192.168.0.3/32
```

### authentication

`http(s)`/`socks`/`mixed` 代理的用户验证，默认空。

每项为 `用户名:密码`，密码可含冒号；没有冒号的条目会被忽略。

```{.yaml linenums="1"}
authentication:
- "user1:pass1"
- "user2:pass2"
```

### skip-auth-prefixes

设置允许跳过验证的 IP 段，默认空。

每项必须带前缀长度。

```{.yaml linenums="1"}
skip-auth-prefixes:
- 127.0.0.1/8
- ::1/128
```

## mode

* ***`rule`*** 规则匹配
* ***`global`*** 全局代理（在 GLOBAL 策略组选择代理/策略）
* ***`direct`*** 全局直连

此项拥有默认值，默认为规则模式。

```{.yaml linenums="1"}
mode: rule
```

## log-level

Concord 输出日志的等级，仅在控制台和控制页面输出，默认 `info`。

```{.yaml linenums="1"}
log-level: info
```

* ***`silent`*** 静默，不输出
* ***`error`*** 仅输出发生错误至无法使用的日志
* ***`warning`*** 输出发生错误但不影响运行的日志，以及 error 级别内容
* ***`info`*** 输出一般运行的内容，以及 error 和 warning 级别的日志
* ***`debug`*** 尽可能输出运行中所有的信息

## ipv6

是否允许内核接受 IPv6 流量。

可选值 `true/false`，默认为 `true`。

```{.yaml linenums="1"}
ipv6: true
```

## TCP Keep Alive 设置

作用于拨出与接受的 TCP 连接。

`keep-alive-idle` 与 `keep-alive-interval` 默认 `0`，`0` 按 15 秒处理。`disable-keep-alive` 默认 `false`。Android 上 keep-alive 固定关闭。

### keep-alive-idle

TCP Keep Alive 的最大空闲时间，单位为秒：

```{.yaml linenums="1"}
keep-alive-idle: 15
```

### keep-alive-interval

TCP Keep Alive 包的间隔，单位为秒：

```{.yaml linenums="1"}
keep-alive-interval: 15
```

### disable-keep-alive

禁用 TCP Keep Alive：

```{.yaml linenums="1"}
disable-keep-alive: false
```

## find-process-mode

控制是否让 Concord 去匹配进程。

* ***`always`*** 开启，强制匹配所有进程
* ***`strict`*** 默认，由 Concord 判断是否开启
* ***`off`*** 不匹配进程

```{.yaml linenums="1"}
find-process-mode: strict
```

- [外部控制](./general/external-controller.md)
- [缓存](./general/profile.md)
- [出站](./general/outbound.md)
- [TLS](./general/tls.md)
- [Geo 数据](./general/geo.md)
- [内存看门狗](./general/memory-watchdog.md)
