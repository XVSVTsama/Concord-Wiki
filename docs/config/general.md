---
description: "Concord 全局配置：入站端口、局域网与认证、运行模式、外部控制、Geo 数据与内存看门狗等顶层字段。"
---

# 全局配置

## 入站端口

这些顶层端口分别为各类代理入站开启监听，默认值都是 `0`，表示关闭对应端口。端口的详细行为见[代理端口](inbound/port.md)。

```{.yaml linenums="1"}
mixed-port: 7890   # HTTP 与 SOCKS 混合端口
port: 7891         # HTTP 代理端口
socks-port: 7892   # SOCKS 代理端口
redir-port: 7893   # redirect 入站端口
tproxy-port: 7894  # TProxy 入站端口
```

## allow-lan

是否允许局域网中的其他设备通过 Concord 的[代理端口](inbound/port.md)访问网络，默认 `false`。

```{.yaml linenums="1"}
allow-lan: true
```

### bind-address

监听的绑定地址，默认 `"*"`。只有在 `allow-lan: true` 时才使用此字段；`allow-lan: false` 时代理端口只监听回环地址。

`"*"`：监听所有本地地址。

`192.168.31.31`：只监听该 IPv4 地址。

`[aaaa::a8aa:ff:fe09:57d8]`：只监听该 IPv6 地址，IPv6 需写在方括号内。

```{.yaml linenums="1"}
bind-address: "*"
```

### lan-allowed-ips

允许连接的来源 IP 网段；代理入站的连接始终会检查此列表，即使 `allow-lan: false`，来自回环地址的连接同样受限。

默认值为 `0.0.0.0/0` 与 `::/0`。显式写成空列表时，所有地址（包括回环地址）都无法连接。

```{.yaml linenums="1"}
lan-allowed-ips:
- 0.0.0.0/0
- ::/0
```

### lan-disallowed-ips

禁止连接的来源 IP 网段，优先级高于白名单，默认为空。

```{.yaml linenums="1"}
lan-disallowed-ips:
- 192.168.0.3/32
```

### authentication

`http`、`socks` 与 `mixed` 代理入站使用的认证凭据，默认空。

每项写作 `用户名:密码`，密码部分可以包含冒号；没有冒号的条目会被忽略。

```{.yaml linenums="1"}
authentication:
- "user1:pass1"
- "user2:pass2"
```

### skip-auth-prefixes

允许跳过认证的来源 IP 网段，默认空。

每项都必须带前缀长度，例如 `/8` 或 `/128`；省略前缀长度会加载失败。

```{.yaml linenums="1"}
skip-auth-prefixes:
- 127.0.0.1/8
- ::1/128
```

## mode

* `rule`：按规则匹配决定出站。
* `global`：由 `GLOBAL` 策略组的选择处理全局流量。
* `direct`：全部流量直连。

该字段有默认值，未填写时为规则模式。

```{.yaml linenums="1"}
mode: rule
```

## log-level

设置日志输出等级，默认 `info`。

```{.yaml linenums="1"}
log-level: info
```

* `silent`：不输出日志。
* `error`：只输出错误级别的日志。
* `warning`：输出警告以及错误级别日志。
* `info`：输出一般运行信息，以及警告和错误。
* `debug`：输出尽可能详细的调试信息。

## ipv6

控制内核是否处理 IPv6 流量，默认 `true`。

```{.yaml linenums="1"}
ipv6: true
```

## TCP Keep Alive 设置

这些选项作用于主动拨出和入站接受的 TCP 连接。

`keep-alive-idle` 与 `keep-alive-interval` 默认为 `0`；未填写或为 `0` 时，空闲时长按 5 分钟（300 秒）、探测间隔按 75 秒处理。填写正数时使用填写值；`disable-keep-alive` 默认为 `false`。Android 平台固定关闭 TCP Keep Alive。

### keep-alive-idle

TCP Keep Alive 的空闲时长，单位秒：

```{.yaml linenums="1"}
keep-alive-idle: 300
```

### keep-alive-interval

TCP Keep Alive 探测包的发送间隔，单位秒：

```{.yaml linenums="1"}
keep-alive-interval: 75
```

### disable-keep-alive

关闭 TCP Keep Alive：

```{.yaml linenums="1"}
disable-keep-alive: false
```

## find-process-mode

控制是否查找连接对应的进程。

* `always`：为每条流查找进程。
* `strict`：默认值，只在规则需要进程信息时查找。
* `off`：不查找进程。

```{.yaml linenums="1"}
find-process-mode: strict
```

## etag-support

是否让 HTTP 代理集合与规则集合的更新使用 ETag 条件请求，默认 `true`。

开启时，只有缓存文件仍保存着与该 ETag 对应的正文，更新请求才会带上 `If-None-Match`；服务端返回 `304 Not Modified` 且重新读取的缓存文件仍是当前已加载的正文时，核心沿用内容并只更新时间，否则重新完整下载。ETag 及其正文摘要保存在主目录的 `etag-cache/` 中，集合的 `path` 不能位于该目录内。Geo 数据库更新不发送 `If-None-Match`。

设为 `false` 时不发送条件请求，也不保存 ETag。

- [外部控制](./general/external-controller.md)
- [缓存](./general/profile.md)
- [出站](./general/outbound.md)
- [TLS](./general/tls.md)
- [Geo 数据](./general/geo.md)
- [内存看门狗](./general/memory-watchdog.md)
