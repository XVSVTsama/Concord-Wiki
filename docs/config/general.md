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

## 允许局域网

允许其他设备经过 Concord 的[代理端口](inbound/port.md)访问互联网，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
allow-lan: true
```

绑定地址，仅允许其他设备通过这个地址访问，默认 `"*"`。

***`"*"`*** 绑定所有 IP 地址

***`192.168.31.31`*** 绑定单个 IPv4 地址

***`[aaaa::a8aa:ff:fe09:57d8]`*** 绑定单个 IPv6 地址

```{.yaml linenums="1"}
bind-address: "*"
```

允许连接的 IP 地址段，仅作用于 `allow-lan` 为 `true` 时。

默认值为 `0.0.0.0/0` 和 `::/0`。写为空列表时，不允许任何地址连接。

```{.yaml linenums="1"}
lan-allowed-ips:
- 0.0.0.0/0
- ::/0
```

禁止连接的 IP 地址段，黑名单优先级高于白名单，默认值为空。

```{.yaml linenums="1"}
lan-disallowed-ips:
- 192.168.0.3/32
```

### 用户验证

`http(s)`/`socks`/`mixed` 代理的用户验证，默认空。

每项为 `用户名:密码`，密码可含冒号。没有冒号的项会被忽略。

```{.yaml linenums="1"}
authentication:
- "user1:pass1"
- "user2:pass2"
```

设置允许跳过验证的 IP 段，默认空。

每项必须带前缀长度。

```{.yaml linenums="1"}
skip-auth-prefixes:
- 127.0.0.1/8
- ::1/128
```

## 运行模式

* ***`rule`*** 规则匹配
* ***`global`*** 全局代理（在 GLOBAL 策略组选择代理/策略）
* ***`direct`*** 全局直连

此项拥有默认值，默认为规则模式。

```{.yaml linenums="1"}
mode: rule
```

## 日志级别

Concord 输出日志的等级，仅在控制台和控制页面输出，默认 `info`。

```{.yaml linenums="1"}
log-level: info
```

* ***`silent`*** 静默，不输出
* ***`error`*** 仅输出发生错误至无法使用的日志
* ***`warning`*** 输出发生错误但不影响运行的日志，以及 error 级别内容
* ***`info`*** 输出一般运行的内容，以及 error 和 warning 级别的日志
* ***`debug`*** 尽可能输出运行中所有的信息

## IPv6

是否允许内核接受 IPv6 流量。

可选值 `true/false`，默认为 `true`。

```{.yaml linenums="1"}
ipv6: true
```

## TCP Keep Alive 设置

作用于拨出与接受的 TCP 连接。

`keep-alive-idle` 与 `keep-alive-interval` 默认 `0`，`0` 按 15 秒处理。`disable-keep-alive` 默认 `false`。Android 上 keep-alive 固定关闭。

TCP Keep Alive 的最大空闲时间，单位为秒：

```{.yaml linenums="1"}
keep-alive-idle: 15
```

TCP Keep Alive 包的间隔，单位为秒：

```{.yaml linenums="1"}
keep-alive-interval: 15
```

禁用 TCP Keep Alive：

```{.yaml linenums="1"}
disable-keep-alive: false
```

## 进程匹配模式

控制是否让 Concord 去匹配进程。

* ***`always`*** 开启，强制匹配所有进程
* ***`strict`*** 默认，由 Concord 判断是否开启
* ***`off`*** 不匹配进程，推荐在路由器上使用此模式

```{.yaml linenums="1"}
find-process-mode: strict
```

## 外部控制 (API)

外部控制器，可以使用 RESTful API 来控制 Concord 内核，接口见 [API](../api.md)。

独立运行（`concord run`）时，从配置文件读取本节字段。嵌入 Concord 的应用自行设置这些值。

API 监听地址，默认空（不监听）。

可以将 127.0.0.1 修改为 0.0.0.0，来监听所有 IP。

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

API 的访问密钥，请求以 `Authorization: Bearer <secret>` 携带，默认空。

```{.yaml linenums="1"}
secret: ""
```

API CORS 标头配置。

`allow-origins` 默认 `['*']`，空列表同样按 `*` 处理。`allow-private-network` 默认 `true`。

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```

## 缓存

两项可选值均为 `true/false`。

```{.yaml linenums="1"}
profile:
  store-selected: true
  # 储存 API 对策略组的选择，以供下次启动时使用，默认 true
  store-fake-ip: false
  # 储存 fake-ip 映射表，域名再次发生连接时使用原有映射地址，默认 false
```

独立运行时，`store-selected` 的选择写入主目录的 `selected.bin`。写入在控制 API 回复前同步完成。

启动或重载时按组名恢复，所选节点仍为成员时才恢复。设为 `false` 时，既不读也不写选择记录。

`store-fake-ip` 的映射保存在主目录的 `fake-ip.cache` / `fake-ip6.cache`。

## 统一延迟

开启统一延迟时，会计算 RTT，以消除连接握手等带来的不同类型节点的延迟差异，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
unified-delay: true
```

## TCP 并发

启用 TCP 并发连接，将会使用 DNS 解析出的所有 IP 地址进行连接，使用第一个成功的连接，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
tcp-concurrent: true
```

## 出站接口 {#outbound-interface}

Concord 的流量出站接口，默认空。

```{.yaml linenums="1"}
interface-name: en0
```

## 路由标记 {#routing-mark}

为 Linux 下的出站连接提供默认流量标记，默认 `0`。

```{.yaml linenums="1"}
routing-mark: 6666
```

## TLS

`tls` 段的自定义 CA 证书列表，默认空。

证书并入出站 TLS 校验的信任根。每项为 PEM 证书文本。

字段名 `custom-certificates` 与拼写变体 `custom-certifactes` 均可使用。两者同时出现时合并。

```{.yaml linenums="1"}
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      ...
      -----END CERTIFICATE-----
```

## Geo 数据

`GEOIP` 读取主目录的 `Country.mmdb`，也可使用 `geoip.db`、`geoip.metadb`、`GEOIP.metadb`。

`IP-ASN` 读取 `ASN.mmdb`。`GEOSITE` 读取 `GeoSite.dat`，也可使用 `GEOSITE.dat`。

规则需要而主目录缺少的文件，会按 `geox-url` 下载。预先放入主目录的文件直接使用。

自动更新 Geo 数据，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
geo-auto-update: false
```

更新间隔，单位为小时，默认 `24`。填 `0` 时不自动更新。

```{.yaml linenums="1"}
geo-update-interval: 24
```

自定 Geo 下载地址，默认值如下：

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```

## 自定全局 UA

自定义外部资源下载时使用的 UA，默认为 `clash.meta/1.10.0`。

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```

## <span class="concord-new-field">内存看门狗</span> <span class="concord-new-badge">✦ Concord 新增</span> {#_10}

进程级内存看门狗，默认关闭。

以下任一条件成立时启用：`memory-watchdog: true`、`memory-report-only: true`、`memory-limit > 0`、`memory-safety-margin > 0`。

```{.yaml linenums="1"}
memory-watchdog: false
# 是否启用看门狗，默认 false
memory-limit: 0
# 固定内存上限，单位为字节，默认 0（不设固定上限）
memory-safety-margin: 0
# 安全余量，单位为字节，默认 0
memory-report-only: false
# 仅报告模式，默认 false
```

* `memory-limit` 为正数时，按固定上限模式运行。否则按系统可用内存模式运行，如 Linux/Android 的 cgroup 或 `/proc/meminfo`、Windows 的 `GlobalMemoryStatusEx`。

    读不到可用内存数值时，看门狗保持关闭，并在应用配置时记录警告。如未设上限的 macOS 桌面。
* `memory-report-only: true` 时，仍发布内存压力，并做无损的池/分配器释放。仅跳过关闭连接与重置会话/DNS。
* 优先级：宿主通过 RPC `config.apply`/`config.patch` 的 `options` 显式设置 > `concord run` 命令行参数 > 配置文件。

    命令行参数为 `--memory-watchdog`、`--memory-limit`、`--memory-safety-margin`、`--memory-report-only`。SIGHUP 与控制 API 的 `PUT /configs` 重载配置文件时，宿主与命令行覆盖保持不变。
