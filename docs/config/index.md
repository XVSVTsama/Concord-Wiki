---
description: "Concord 配置总览：Clash profile 格式的顶层字段、最小示例与各配置章节入口。"
---

# 配置

配置文件为 YAML 格式的 Clash profile。

顶层字段分为全局标量与配置段。全局标量如端口、模式、日志。配置段如 `dns`、`tun`、`proxies`、`rules`。

<div class="grid cards" markdown>

- :material-cog-outline: &nbsp; __[全局配置][general]__

    顶层标量字段、外部控制、Geo 数据

- :material-login: &nbsp; __[流量入站][inbound]__

    代理端口、TUN、listeners 服务端

- :material-logout: &nbsp; __[出站代理][proxie]__

    节点协议与通用字段

- :material-format-list-group: &nbsp; __[策略组][proxy-group]__

    select、url-test、smart 等选路组

- :material-shuffle-variant: &nbsp; __[路由规则][rule]__

    规则语法与匹配顺序

- :material-dns-outline: &nbsp; __[DNS][dns]__

    上游、fake-ip、hosts

- :material-shield-lock: &nbsp; __[MITM][mitm]__ <span class="concord-new-badge">✦ Concord 新增</span>

    HTTPS 拦截、重写、脚本与模块

- :material-lan: &nbsp; __[Mesh][mesh]__ <span class="concord-new-badge">✦ Concord 架构</span>

    加入 tailnet 组网并接管路由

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

启动前可用 `concord -t -c config.yaml` 校验。带订阅、smart 组与注释开关的整份配置见[完整示例](../handbook/example.md)，语法要点见[配置语法](../handbook/syntax.md)。

无法构建的节点会被搁置，并列在输出的 JSON 警告中。其余部分照常加载。

## 顶层结构

| 字段 | 说明 | 章节 |
|---|---|---|
| `mixed-port`、`port`、`socks-port`、`redir-port`、`tproxy-port` | 代理入站端口，`0` 表示关闭 | [入站](inbound/index.md) |
| `allow-lan`、`bind-address`、`lan-allowed-ips`、`lan-disallowed-ips`、`authentication`、`skip-auth-prefixes` | 局域网访问与入站认证 | [全局配置](general.md) |
| `mode`、`log-level`、`ipv6`、`find-process-mode` | 运行模式、日志与进程匹配 | [全局配置](general.md) |
| `unified-delay`、`tcp-concurrent`、`keep-alive-idle`、`keep-alive-interval`、`disable-keep-alive` | 延迟测速、TCP 并发与 Keep Alive | [全局配置](general.md) |
| `interface-name`、`routing-mark`、`global-ua` | 出站接口、路由标记与下载 UA | [全局配置](general.md) |
| `external-controller`、`secret`、`external-controller-cors` | Clash REST API 监听与访问控制 | [全局配置](general.md)、[API](../api.md) |
| `dns`、`hosts` | DNS 解析与静态主机映射 | [DNS](dns/index.md)、[hosts](dns/hosts.md) |
| `tun` | TUN 入站 | [Tun](inbound/tun.md) |
| `sniffer` | 域名嗅探 | [域名嗅探](sniff/index.md) |
| `listeners`、`ss-config`、`vmess-config`、`tuic-server` | 协议服务端入站 | [入站](inbound/index.md) |
| `tunnels` | 流量转发隧道 | [流量隧道](tunnels.md) |
| `proxies` | 出站节点 | [出站代理](proxies/index.md) |
| `proxy-providers` | 代理集合 | [代理集合](proxy-providers/index.md) |
| `proxy-groups` | 策略组 | [代理组](proxy-groups/index.md) |
| `rules`、`sub-rules` | 路由规则与子规则 | [路由规则](rules/index.md)、[子规则](sub-rule.md) |
| `rule-providers` | 规则集合 | [规则集合](rule-providers/index.md) |
| `geox-url`、`geo-auto-update`、`geo-update-interval` | Geo 数据下载与更新 | [全局配置](general.md) |
| `profile` | 策略组选择与 fake-ip 映射的持久化 | [全局配置](general.md) |
| `tls` | 自定义 CA 证书 | [全局配置](general.md) |
| `mitm` | HTTPS 拦截与模块 | [MITM](mitm/index.md) |
| `mesh` | Tailscale 组网 | [Mesh](mesh/index.md) |
| `ntp` | NTP 时间同步 | [NTP](ntp/index.md) |
| `experimental` | 实验性选项 | [实验性配置](experimental.md) |
| `memory-watchdog`、`memory-limit`、`memory-safety-margin`、`memory-report-only` | 进程内存看门狗 | [全局配置](general.md) |

[general]: ./general.md
[inbound]: ./inbound/index.md
[proxy-group]: ./proxy-groups/index.md
[proxie]: ./proxies/index.md
[rule]: ./rules/index.md
[dns]: ./dns/index.md
[mitm]: ./mitm/index.md
[mesh]: ./mesh/index.md
