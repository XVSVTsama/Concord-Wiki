---
description: "Concord 完整配置示例：一份可直接修改的桌面配置，含 fake-ip DNS、节点与订阅、代理组与分流规则。"
---

# 完整示例

一份可直接改的桌面配置：本地混合端口、fake-ip DNS、一个 NaiveProxy 节点加一份订阅、select 手动组套 smart 自动组、国内直连其余走代理。MITM 与 Mesh 以注释开关给出，需要时取消注释。

把 `<...>` 占位符换成自己的值，保存为 `config.yaml`，先校验再运行：

```sh
concord -t -c config.yaml
concord run -c config.yaml
```

```yaml
# 全局：本地端口、模式、面板
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: true
external-controller: 127.0.0.1:9090
secret: <面板密钥>

# DNS：fake-ip 模式，上游用 DoH
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - https://dns.example.com/dns-query

# 手写节点：NaiveProxy
proxies:
  - name: Naive 节点
    type: naive
    server: naive.example.com
    port: 443
    username: <用户名>
    password: <密码>
    sni: naive.example.com

# 订阅：每小时更新，带健康检查
proxy-providers:
  订阅:
    type: http
    url: <订阅地址>
    interval: 3600
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300

# 代理组：手动组选自动组或手写节点，自动组在订阅节点里选
proxy-groups:
  - name: 代理
    type: select
    proxies:
      - 自动
      - Naive 节点
    use:
      - 订阅
  - name: 自动
    type: smart
    use:
      - 订阅
    url: https://www.gstatic.com/generate_204
    interval: 300
    tolerance: 20

# 规则：国内直连，其余走代理组
rules:
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,代理

# MITM：需要 HTTPS 拦截、重写或模块时取消注释，见 MITM 页
# mitm:
#   enable: true
#   hostname:
#     - '*.example.com'

# Mesh：需要整机加入 tailnet 时取消注释，见 Mesh 页
# mesh:
#   tailscale:
#     enable: true
#     hostname: my-pc
#     auth-key: <auth key>
```

## 分段说明

### 全局

`mixed-port` 是本地 HTTP/SOCKS 混合代理端口，浏览器或系统代理指向 `127.0.0.1:7890`。`allow-lan: false` 只接受本机连接；要给局域网设备用时改 `true` 并考虑入站认证。`mode: rule` 按规则分流。`external-controller` 与 `secret` 给面板用，密钥换成自己的随机字符串，面板连接方式见[客户端与面板](../startup/clients.md)。字段细节见[全局配置](../config/general.md)。

### DNS

`enhanced-mode: fake-ip` 给域名分配 `fake-ip-range` 内的假地址，连接时再还原域名，分流规则因此能按域名判断。`nameserver` 换成自己可达的 DoH 或普通 DNS 上游。需要按域名指定上游、过滤 fake-ip 等，见 [DNS](../config/dns/index.md)。

### 手写节点与订阅

`proxies` 里是手写节点，示例为 [NaiveProxy](../config/proxies/naive.md)：`server`、`username`、`password` 换成服务端的，`sni` 与证书域名一致时可省略。其他协议的字段见[出站代理](../config/proxies/index.md)。

`proxy-providers` 是订阅：`url` 换成订阅地址，`interval` 是更新间隔（秒）。`health-check` 定期测延迟，smart 组与面板的延迟显示都依赖它。订阅的缓存路径、过滤、覆写等见[代理集合](../config/proxy-providers/index.md)。没有订阅时删掉这一段，并把代理组的 `use` 改为 `proxies` 列出手写节点名。

### 代理组

`代理` 是 [select](../config/proxy-groups/select.md) 手动组：成员含自动组、手写节点和订阅的全部节点（`use` 引入），在面板里切换。`自动` 是 [smart](../config/proxy-groups/smart.md) 组：在订阅节点中结合健康检查延迟与近期连接表现自动选，`tolerance` 是切换容差（毫秒），表现接近时不频繁跳动。想偏好某类节点时给 smart 组加 `policy-priority`，见 smart 页。

### 规则

规则自上而下匹配，命中即停：`GEOSITE,cn` 与 `GEOIP,CN` 让国内域名与 IP 直连，最后 `MATCH` 兜底走代理组。Geo 数据首次使用时自动下载到主目录。规则类型与写法见[路由规则](../config/rules/index.md)；把常用规则抽成集合见[规则集合](../config/rule-providers/index.md)。

### 注释开关

- [MITM](../config/mitm/index.md)：取消注释后对 `hostname` 列出的域名做 HTTPS 拦截，可再加重写、脚本与模块。启用前先读 MITM 页的证书与信任说明。
- [Mesh](../config/mesh/tailscale.md)：取消注释并填 `auth-key` 后整机加入 tailnet，tailnet 的名称与路由优先于规则。需要 Tailscale 库与可执行文件同目录，见[安装](../startup/install.md)。

## 改完之后

1. 占位符全部替换，密码与密钥类值建议加单引号，原因见[配置语法](syntax.md#strings)。
2. `concord -t -c config.yaml` 校验，逐条确认 `warning`，见[配置语法](syntax.md#validation)。
3. `concord run -c config.yaml` 运行，面板连 `127.0.0.1:9090` 确认节点与规则生效；出问题先查[常见问题](../startup/faq.md)。
