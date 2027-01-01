---
description: "Concord 配置总览：Clash profile 格式的顶层字段、最小示例与各配置章节入口。"
---

# 配置架构总览

配置文件采用 YAML 格式的 profile 结构。

顶层选项分为全局标量与配置段两类：前者包含端口、运行模式、日志等级等标量字段，后者包含 `dns`、`tun`、`proxies`、`rules` 等配置段。

<div class="grid cards" markdown>

- :material-cog-outline: &nbsp; __[全局配置][general]__

    顶层选项、外部控制、Geo 数据与内存看门狗

- :material-login: &nbsp; __[流量入站][inbound]__

    代理端口、TUN 与协议服务端

- :material-logout: &nbsp; __[出站代理][proxie]__

    节点协议与通用出站字段

- :material-format-list-group: &nbsp; __[策略组][proxy-group]__

    select、url-test、smart 等选路方式

- :material-shuffle-variant: &nbsp; __[路由规则][rule]__

    规则语法、匹配顺序与子规则

- :material-dns-outline: &nbsp; __[DNS][dns]__

    上游服务器、fake-ip 与 hosts

- :material-shield-lock: &nbsp; __[MITM][mitm]__

    拦截 HTTPS 流量，支持重写、脚本与模块

- :material-lan: &nbsp; __[Mesh][mesh]__

    加入 tailnet 组网并接管名称与路由

</div>

## 最小示例

```{.yaml linenums="1"}
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: true
external-controller: 127.0.0.1:9090
secret: ""

proxies:
- name: example
  type: socks5
  server: 127.0.0.1
  port: 1080

proxy-groups:
- name: PROXY
  type: select
  proxies:
  - example
  - DIRECT

rules:
- DOMAIN-SUFFIX,example.com,PROXY
- MATCH,DIRECT
```

包含订阅、`smart` 策略组与注释开关的完整配置见[完整示例](../handbook/example.md)；把来源配置经脚本与补丁组合成 profile 的格式见[配置配方](compose.md)。

节点不受支持或无法构建时会被搁置并附带警告，其余部分照常加载。规则格式错误、非法字段或引用不存在的对象会使整个配置被拒绝：独立运行且已有配置在运行时，当前运行的配置保持不变；由宿主驱动或尚无配置运行时，核心退回内置的空配置并拒绝所有连接，直到应用新的 profile（被劫持的 DNS 查询仍会应答，核心自身的下载与探测仍会发出）。`concord -t -c <file>` 只加载配置并输出警告，不启动监听，也不构建出站。

## 顶层结构

### `mixed-port`

HTTP 与 SOCKS 共用的混合代理入站端口；设为 `0` 表示关闭。[入站](inbound/index.md)

### `port`

HTTP 代理入站端口；设为 `0` 表示关闭。[入站](inbound/index.md)

### `socks-port`

SOCKS 代理入站端口；设为 `0` 表示关闭。[入站](inbound/index.md)

### `redir-port`

redirect 入站端口；设为 `0` 表示关闭。[入站](inbound/index.md)

### `tproxy-port`

TProxy 入站端口；设为 `0` 表示关闭。[入站](inbound/index.md)

### `allow-lan`

是否允许局域网设备使用代理端口，默认 `false`。[全局配置](general.md)

### `bind-address`

代理监听的绑定地址，默认 `"*"`。[全局配置](general.md)

### `lan-allowed-ips`

允许连接代理端口的来源地址段。[全局配置](general.md)

### `lan-disallowed-ips`

禁止连接代理端口的来源地址段。[全局配置](general.md)

### `authentication`

代理入站的用户名与密码列表。[全局配置](general.md)

### `skip-auth-prefixes`

无需认证即可使用代理的来源网段。[全局配置](general.md)

### `mode`

运行模式可选 `rule`、`global`、`direct`，默认 `rule`。[全局配置](general.md)

### `log-level`

日志输出等级，默认 `info`。[全局配置](general.md)

### `ipv6`

是否启用 IPv6 流量处理，默认 `true`。[全局配置](general.md)

### `find-process-mode`

进程查找模式，默认 `strict`。[全局配置](general.md)

### `unified-delay`

是否启用统一延迟计算，默认 `false`。[全局配置](general.md)

### `tcp-concurrent`

是否并发连接解析出的多个地址，默认 `false`。[全局配置](general.md)

### `keep-alive-idle`

TCP Keep Alive 的空闲时长，单位秒。[全局配置](general.md)

### `keep-alive-interval`

TCP Keep Alive 的探测间隔，单位秒。[全局配置](general.md)

### `disable-keep-alive`

是否关闭 TCP Keep Alive，默认 `false`。[全局配置](general.md)

### `interface-name`

出站连接绑定的网络接口。[全局配置](general.md)

### `routing-mark`

Linux 出站连接使用的默认路由标记。[全局配置](general.md)

### `global-ua`

下载外部资源时使用的 User-Agent。[全局配置](general.md)

### `etag-support`

HTTP 代理集合与规则集合是否使用 ETag 条件更新，默认 `true`。[全局配置](general.md)

### `external-controller`

控制 API 的监听地址。[全局配置](general.md)

### `secret`

控制 API 的访问密钥。[全局配置](general.md)

### `external-controller-cors`

控制 API 的跨域配置。[全局配置](general.md)

### `external-ui`

独立运行时由外部控制服务在 `/ui/` 下提供的仪表盘静态文件目录，须位于主目录内；默认空（不提供）。[外部控制](general/external-controller.md)

### `external-ui-name`

校验为 `external-ui` 目录内的相对名称，不改变实际提供的目录；默认空。[外部控制](general/external-controller.md)

### `dns`

DNS 解析相关选项。[DNS](dns/index.md)

### `hosts`

静态主机名与地址映射。[hosts](dns/hosts.md)

### `tun`

TUN 虚拟网卡入站。[Tun](inbound/tun.md)

### `sniffer`

根据流量内容识别域名。[域名嗅探](sniff/index.md)

### `listeners`

以声明方式定义协议服务端入站。[入站](inbound/index.md)

### `ss-config`

Shadowsocks 服务端配置入口。[入站](inbound/index.md)

### `vmess-config`

VMess 服务端配置入口。[入站](inbound/index.md)

### `tuic-server`

TUIC 服务端监听配置。[入站](inbound/index.md)

### `tunnels`

本地到固定目标的流量转发。[流量隧道](tunnels.md)

### `proxies`

出站节点列表。[出站代理](proxies/index.md)

### `proxy-providers`

节点集合来源。[代理集合](proxy-providers/index.md)

### `proxy-groups`

策略组配置。[代理组](proxy-groups/index.md)

### `rules`

路由规则列表。[路由规则](rules/index.md)

### `sub-rules`

可复用的具名子规则集合。[子规则](rules/sub-rule.md)

### `rule-providers`

规则集合来源。[规则集合](rule-providers/index.md)

### `geox-url`

Geo 数据库下载地址。[全局配置](general.md)

### `geo-auto-update`

是否自动更新 Geo 数据库，默认 `false`。[全局配置](general.md)

### `geo-update-interval`

自动更新 Geo 数据的时间间隔，单位小时，默认 `24`。[全局配置](general.md)

### `profile`

策略组选择与 fake-ip 映射的持久化选项。[全局配置](general.md)

### `tls`

配置自定义 CA 证书。[全局配置](general.md)

### `mitm`

HTTPS 拦截、重写、脚本与模块。[MITM](mitm/index.md)

### `mesh`

声明本机加入的组网网络。[Mesh](mesh/index.md)

### `ntp`

NTP 时间同步服务。[NTP](ntp/index.md)

### `experimental`

实验性功能开关。[实验性配置](experimental.md)

### `memory-watchdog`

是否启用进程内存看门狗，默认关闭。[全局配置](general.md)

### `memory-limit`

固定内存上限，单位字节，默认 `0` 表示不设固定上限。[全局配置](general.md)

### `memory-safety-margin`

看门狗的安全余量，单位字节，默认 `0`。[全局配置](general.md)

### `memory-report-only`

看门狗只报告、不执行连接关闭与重置，默认 `false`。[全局配置](general.md)


[general]: ./general.md
[inbound]: ./inbound/index.md
[proxy-group]: ./proxy-groups/index.md
[proxie]: ./proxies/index.md
[rule]: ./rules/index.md
[dns]: ./dns/index.md
[mitm]: ./mitm/index.md
[mesh]: ./mesh/index.md
