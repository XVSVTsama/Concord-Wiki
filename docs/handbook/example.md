---
description: "Concord 完整配置示例：全部配置段与字段的带注释全集。"
---

# 完整示例

一份字段全集的带注释配置：顶层、DNS、TUN、入站、出站、代理组、集合、规则、嗅探、MITM、Mesh 等全部配置段逐字段给出，注释写用途、取值与默认值。各协议节点与各类型入站的专属字段见各自页面；示例为每种类型给出一个通用节点。

```yaml
# ===== 顶层：端口与入站 =====
mixed-port: 7890        # HTTP 与 SOCKS 混合入站端口，默认 0（关闭）
# port: 7891            # HTTP 代理入站端口，默认 0
# socks-port: 7892      # SOCKS 代理入站端口，默认 0
# redir-port: 7893      # redirect 入站端口，默认 0
# tproxy-port: 7894     # TProxy 入站端口，默认 0
allow-lan: false        # 允许局域网设备经代理端口访问，默认 false
bind-address: '*'       # 绑定地址，默认 *（所有地址），可填单个 IP
lan-allowed-ips:        # 对代理端口连接恒检查（含 allow-lan: false 的回环连接），默认 0.0.0.0/0 与 ::/0
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []  # 禁止连接的网段，黑名单优先，默认空
authentication: []      # 入站用户验证，每项 用户名:密码，默认空
skip-auth-prefixes: []  # 跳过验证的网段，每项须带前缀长度，默认空

# ===== 顶层：运行 =====
mode: rule              # rule 规则匹配 / global 全局代理 / direct 全局直连，默认 rule
log-level: info         # silent/error/warning/info/debug，默认 info
ipv6: true              # 接受 IPv6 流量，默认 true
keep-alive-idle: 0      # TCP Keep Alive 最大空闲秒数，默认 0（按 300 秒）
keep-alive-interval: 0  # Keep Alive 包间隔秒数，默认 0（按 75 秒）
disable-keep-alive: false # 禁用 Keep Alive，默认 false；Android 固定关闭
find-process-mode: strict # always/strict/off 进程匹配，默认 strict
unified-delay: false    # 统一延迟（计 RTT 消除握手差异），默认 false
tcp-concurrent: false   # TCP 并发连接全部解析 IP 取最快，默认 false
interface-name: ''      # 出站接口名，默认空（系统选择）
routing-mark: 0         # Linux 出站路由标记，默认 0
global-ua: clash.meta/1.10.0 # 外部资源下载 UA，默认 clash.meta/1.10.0
etag-support: true      # 代理集合与规则集合的 HTTP 更新使用 ETag 条件请求，默认 true

# ===== 外部控制（API）=====
external-controller: 127.0.0.1:9090 # API 监听地址，默认空（不监听）
secret: ''              # API 访问密钥（Bearer），默认空
external-controller-cors:
  allow-origins: ['*']  # CORS 允许来源，默认 ['*']
  allow-private-network: true # 允许私有网络来源，默认 true
# external-ui: ''       # 可选仪表盘静态目录，须在主目录内，默认空（不提供）
# external-ui-name: ''  # 校验为 external-ui 内的相对名称，不改变实际提供的目录

# ===== 缓存 =====
profile:
  store-selected: true  # 储存策略组选择供下次恢复，默认 true
  store-fake-ip: false  # 储存 fake-ip 映射表，默认 false

# ===== TLS 自定义 CA =====
tls:
  custom-certificates: [] # PEM 证书文本列表，并入出站 TLS 信任根，默认空

# ===== Geo 数据 =====
geo-auto-update: false  # 自动更新 Geo 数据，默认 false
geo-update-interval: 24 # 更新间隔（小时），默认 24，0 为不更新
geox-url:               # Geo 下载地址，默认如下
  mmdb: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb
  asn: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb
  geosite: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat

# ===== 内存看门狗（Concord 新增）=====
memory-watchdog: false  # 启用看门狗，默认 false
memory-limit: 0         # 固定内存上限（字节），默认 0（不设）
memory-safety-margin: 0 # 安全余量（字节），默认 0
memory-report-only: false # 仅报告模式，默认 false

# ===== 实验 =====
experimental:
  dialer-ip4p-convert: false # IP4P 地址先还原再连接，默认 false

# ===== hosts：静态域名映射 =====
hosts:
  example.com: 127.0.0.1        # 单个 IP
  '*.example.org': [127.0.0.1]  # 一级子域通配，值可为 IP 数组
  # '+.example.net': 127.0.0.1  # 本身及所有子域
  # alias.example.com: example.com # 别名，跟随目标域名查询

# ===== DNS =====
dns:
  enable: true          # 启用内置 DNS，默认 false；启用时 nameserver 不可空
  cache-algorithm: lru  # 缓存算法 lru/arc，默认 lru
  cache-max-size: 0     # 缓存容量（条），默认 0（4096）
  prefer-h3: false      # DoH 优先 HTTP/3，默认 false
  listen: ''            # DNS 服务监听 地址:端口，默认空（不监听）
  listen-routing-mark: 0 # DNS 监听 socket 路由标记，默认 0
  ipv6: false           # 解析 IPv6（AAAA），默认 false，另需顶层 ipv6
  ipv6-timeout: 100     # 等 AAAA 结果的毫秒数，默认 100
  enhanced-mode: fake-ip # normal/fake-ip/redir-host，默认 redir-host
  fake-ip-range: 198.18.0.1/16 # IPv4 fake-ip 段，默认 198.18.0.1/16
  # fake-ip-range6: fdfe:dcba:9876::1/64 # IPv6 fake-ip 段，默认空
  fake-ip-filter-mode: blacklist # blacklist/whitelist/rule，默认 blacklist
  fake-ip-filter:       # 不分配 fake-ip 的域名
    - '*.lan'
    - '*.local'
  fake-ip-ttl: 1        # fake-ip 应答 TTL（秒），默认 1
  use-hosts: true       # 回应 hosts 配置，默认 true
  use-system-hosts: true # 查询系统 hosts，默认 true
  append-system: false  # nameserver 末尾追加 system://，默认 false
  respect-rules: false  # DNS 连接遵守路由规则，默认 false；启用须配 proxy-server-nameserver
  default-nameserver:   # 解析 DNS 服务器域名的默认 DNS，至少一个
    - 223.5.5.5
  nameserver:           # 默认解析服务器
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver-policy:    # 按域名指定服务器，命中只用该条目
    '+.example.com': https://doh.pub/dns-query
    # 'geosite:cn': [https://doh.pub/dns-query]
    # 'rule-set:cn': [https://doh.pub/dns-query]
  fallback:             # 备用解析服务器
    - tls://8.8.8.8
  fallback-filter:      # fallback 结果过滤
    geoip: true         # 按 GeoIP 过滤，默认 false
    geoip-code: CN      # 国家代码，默认空
    geosite: [gfw]      # 命中的 geosite 走 fallback
    ipcidr: [240.0.0.0/4] # 命中的网段走 fallback
    domain: ['+.google.com'] # 命中的域名走 fallback
  fallback-lazy-query: false # fallback 延迟查询，默认 false
  proxy-server-nameserver: # 节点域名解析服务器，默认空（随 nameserver）
    - https://doh.pub/dns-query
  proxy-server-nameserver-policy: {} # 节点域名按域名指定，仅上一项非空时生效
  direct-nameserver: [] # direct 出口解析服务器，默认空（随 nameserver）
  direct-nameserver-follow-policy: false # direct 是否遵循 nameserver-policy，默认 false
  # 服务器地址可带附加参数，如 https://doh.pub/dns-query#h3=true、#skip-cert-verify=true、
  # #ecs=1.2.3.0/24、#disable-ipv6=true，见 DNS 类型页

# ===== TUN =====
tun:
  enable: false         # 启用 TUN，默认 false，需平台权限
  device: ''            # 网卡名，默认系统分配；macOS 只能 utun 加数字
  mtu: 9000             # 最大传输单元，默认 9000
  auto-route: true      # 自动设置全局路由进 TUN，默认 true
  auto-detect-interface: true # 自动选择出口接口，默认 true
  strict-route: false   # auto-route 时严格路由，默认 false
  dns-hijack: [any:53]  # DNS 劫持列表，默认 [0.0.0.0:53]
  route-address: []     # 只路由这些网段而非默认路由，默认空
  route-exclude-address: [] # 排除这些网段，默认空
  congestion-controller: cubic # cubic/reno/bbr，默认 cubic
  udp-timeout: 300      # UDP NAT 过期秒数，默认 300
  disable-icmp-forwarding: false # 禁用 ICMP 转发，默认 false
  # include-interface: [eth0]  # 只路由这些接口
  # exclude-interface: [eth1]  # 排除这些接口
  # include-uid: [0]           # 只路由这些用户（Linux/Android）
  # exclude-uid: [1000]        # 排除这些用户
  # exclude-src-port: [53]     # 按来源端口排除
  # exclude-dst-port: [53]     # 按目标端口排除
  auto-redirect: false  # 仅桌面 Linux，自动重定向 TCP，需 auto-route，默认 false
  # auto-redirect-input-mark: 8227          # 0x2023，0 使用默认
  # auto-redirect-output-mark: 8228         # 0x2024，0 使用默认
  # auto-redirect-iproute2-fallback-rule-index: 32768 # 0 使用默认
  # route-address-set: [cn]                 # ipcidr 规则提供者名，仅 nftables 模式
  # route-exclude-address-set: [private]    # 排除的 ipcidr 规则提供者名
  # gso: false                             # Linux 上 offload 始终启用；false 仅给出 info 提示

# ===== listeners：服务端入站（通用字段，专属字段见各类型页）=====
listeners: []
# listeners:
#   - name: mixed-in    # 名称，不可重复
#     type: mixed       # http/socks/mixed/ss/vmess/vless/trojan/tuic/hysteria2 等
#     listen: 0.0.0.0   # 监听地址
#     port: 7895        # 监听端口
#     routing-mark: 0   # 路由标记
#     rule: sub-rule-name # 命中的子规则名
#     proxy: DIRECT     # 直接指定出站，跳过规则

# ss-config: 'ss://aes-128-gcm:pass@0.0.0.0:8388' # SS 服务端配置入口
# vmess-config: 'vmess://user:00000000-0000-0000-0000-000000000000@0.0.0.0:10086' # VMess 服务端配置入口
# tuic-server: {enable: false, listen: 0.0.0.0:10443, token: [token], certificate: '', private-key: ''} # TUIC 快捷入站

# ===== tunnels：端口转发 =====
tunnels: []
# tunnels:
#   - network: [tcp, udp] # 转发协议
#     address: 127.0.0.1:8080 # 本地监听地址
#     target: example.com:80  # 转发目标
#     proxy: DIRECT       # 经此出站转发

# ===== 出站节点（通用字段，协议专属字段见各协议页）=====
proxies:
  - name: 节点1          # 名称，必填不可重复
    type: naive         # 协议类型，必填
    server: example.com # 服务器地址
    port: 443           # 服务器端口
    username: user      # 用户名（naive）
    password: pass      # 密码（naive）
    sni: example.com    # TLS SNI
    ip-version: dual    # dual/ipv4/ipv6/ipv4-prefer/ipv6-prefer，默认 dual
    udp: true           # 支持 UDP
    interface-name: ''  # 绑定出站接口，默认空
    routing-mark: 0     # 路由标记，默认 0
    tfo: false          # TCP Fast Open，默认 false
    mptcp: false        # Multipath TCP，默认 false
    dialer-proxy: ''    # 经此出站拨号（链式代理），默认空
    smux:               # sing-mux 多路复用
      enabled: false    # 默认 false
      protocol: h2mux   # h2mux/smux/yamux
      max-connections: 0
      min-streams: 0
      max-streams: 0
      statistic: false
      only-tcp: false
      padding: false
      # brutal-opts: {enabled: false, up: 0, down: 0}

# ===== 代理集合（订阅）=====
proxy-providers:
  订阅:
    type: http          # http/file/inline
    url: https://example.com/sub # 订阅地址（http 时）
    path: ./providers/sub.yaml   # 缓存路径
    interval: 3600      # 更新间隔（秒），0 不更新
    proxy: DIRECT       # 经此出站下载
    size-limit: 0       # 下载大小上限（字节）；0、负数或不填时为 64 MiB
    header: {}          # 自定义请求头
    dialer-proxy: ''    # 集合内节点统一链式出站
    # age-secret-key: '' # age 加密订阅的私钥
    health-check:
      enable: true      # 健康检查，默认 false
      url: https://www.gstatic.com/generate_204 # 测速地址
      interval: 300     # 检查间隔（秒）
      timeout: 5000     # 超时（毫秒）
      lazy: true        # 懒检查，默认 true
      expected-status: '*' # 期望状态码，默认 *
    override:
      additional-prefix: '' # 节点名前缀
      additional-suffix: '' # 节点名后缀
      # proxy-name: [...]   # 节点改名规则
      # 其余键覆写节点同名字段，如 udp: true
    filter: ''          # 只保留名称命中的节点（正则）
    exclude-filter: ''  # 排除名称命中的节点
    exclude-type: ''    # 排除这些类型的节点
    # payload: []       # type: inline 时直接写节点列表

# ===== 策略组（通用字段，各类型专属见各组页）=====
proxy-groups:
  - name: 代理           # 名称，必填
    type: select        # select/url-test/fallback/load-balance/smart
    proxies: [自动, 节点1, DIRECT] # 成员：节点、组、预置出站
    use: [订阅]          # 引入集合的全部节点
    # use-position: 0   # use 成员插入位置
    url: https://www.gstatic.com/generate_204 # 健康检查地址
    interval: 300       # 检查间隔（秒）
    lazy: true          # 懒检查，默认 true
    empty-fallback: COMPATIBLE # 组为空时的回退出站
    timeout: 5000       # 检查超时（毫秒），默认 5000
    max-failed-times: 5 # 连续失败判定次数，默认 5
    disable-udp: false  # 组内禁用 UDP，默认 false
    include-all: false  # 包含全部节点与集合
    include-all-proxies: false # 包含全部手写节点
    include-all-providers: false # 包含全部集合节点
    filter: ''          # 成员名称过滤（正则）
    exclude-filter: ''  # 成员名称排除
    exclude-type: ''    # 成员类型排除
    expected-status: '*' # 健康检查期望状态码，默认 *
    hidden: false       # 面板中隐藏，默认 false
    icon: ''            # 面板图标 URL
  - name: 自动
    type: smart         # Concord 引入：结合延迟与连接表现自动选
    use: [订阅]
    tolerance: 20       # 切换容差（毫秒）
    # policy-priority: '香港:1.5;日本:1.2' # 名称模式:偏好因子，; 分隔

# ===== 规则集合 =====
rule-providers:
  cn:
    type: http          # http/file/inline
    url: https://example.com/cn.mrs # 集合地址（http 时）
    path: ./rules/cn.mrs # 缓存路径
    interval: 86400     # 更新间隔（秒）
    proxy: DIRECT       # 经此出站下载
    behavior: domain    # domain/ipcidr
    format: mrs         # mrs/yaml/text
    size-limit: 0       # 下载大小上限（字节）；0、负数或不填时为 64 MiB
    header: {}          # 自定义请求头
    # payload: []       # type: inline 时直接写条目

# ===== 子规则 =====
sub-rules: {}
# sub-rules:
#   sub-rule-name:
#     - DOMAIN-SUFFIX,example.com,DIRECT
#     - MATCH,代理

# ===== 路由规则：自上而下，命中即停 =====
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT
  - RULE-SET,cn,DIRECT
  - MATCH,代理

# ===== 域名嗅探 =====
sniffer:
  enable: false         # 启用嗅探，默认 false
  force-dns-mapping: true # redir-host 流量加入嗅探候选，默认 true
  parse-pure-ip: true   # 纯 IP 目标加入嗅探候选，默认 true
  override-destination: true # 嗅探结果作实际目标，默认 true
  sniff:                # 按协议嗅探，键仅 HTTP/TLS/QUIC
    HTTP: {ports: [80, 8080-8880], override-destination: true}
    TLS: {ports: [443, 8443]}
    QUIC: {ports: [443, 8443]}
  # sniffing: [HTTP, TLS, QUIC]  # sniff 为空时的替代写法
  # port-whitelist: [80, 443]    # sniff 为空时各协议共用端口
  force-domain: []      # 已知域名也进入强制嗅探流程
  skip-domain: []       # 嗅探结果命中时不采用
  skip-src-address: []  # 跳过这些来源
  skip-dst-address: []  # 跳过这些目标

# ===== NTP 校时 =====
ntp:
  enable: false         # 周期校时，默认 false
  write-to-system: false # 同步系统时间（需管理员，Android 忽略），默认 false
  server: time.apple.com # NTP 服务器，默认 time.apple.com
  port: 123             # 端口，默认 123
  interval: 30          # 间隔（分钟），默认 30
  dialer-proxy: ''      # 经此出站查询，默认空（直连）

# ===== MITM：HTTPS 拦截（Concord 新增，默认关闭）=====
mitm:
  enable: false         # 开启拦截解密，默认 false
  hostname: ['*.example.com'] # 解密的主机，支持通配与 - 排除
  hostname-disabled: [] # 从 hostname 中取出的条目
  skip-server-cert-verify: false # 不校验上游证书，默认 false
  skip-server-cert-verify-hostname: [] # 单独免校验的主机
  client-source-address: [] # 只为这些来源解密，默认全部
  auto-quic-block: true # 丢弃命中主机新 UDP 流迫使回退 TCP，默认 true
  url-rewrite: []       # URL 重写行，见重写行页
  header-rewrite: []    # 头重写行
  body-rewrite: []      # 正文重写行
  map-local: []         # 本地应答行
  request-body-mock: [] # 请求体替换行
  script: []            # QuickJS 脚本行，见脚本页
  h2: false             # 对客户端提供 HTTP/2，默认 false
  modules: []           # 生效模块，见模块页
  module-policy: {}     # 模块策略名到出站名的映射
  module-language: ''   # 模块需求判定语言，如 zh-Hans
  decrypt-tls: true     # 宿主控制：false 时不解密 HTTPS，只改明文 HTTP
  ca-fingerprint: ''    # 宿主核验的 CA 指纹；空表示不限定
  limits:               # 资源上限，正数覆盖默认
    script-concurrency: 4
    max-body-size: 10485760
    body-buffer: 83886080    # 正文缓冲上限，默认 80 MiB
    script-memory: 503316480 # 脚本内存上限，默认 480 MiB
    capture-entries: 2000
    capture-bytes: 67108864  # 捕获正文上限，默认 64 MiB
    certificate-cache: 1024
    max-sessions: 0     # 0 不限

# ===== Mesh：组网（Concord 架构，默认关闭）=====
mesh:
  tailscale:
    enable: false       # 加入 tailnet，默认 false
    hostname: ''        # 节点主机名，默认系统主机名
    auth-key: ''        # 登录 auth key
    control-url: ''     # 自建控制服务地址，默认 Tailscale 控制服务
    state-dir: ''       # 状态目录，默认主目录下 tailscale
    ephemeral: false    # 临时节点，默认 false
    accept-routes: false # 接受子网路由，默认 false
    inbound:             # tailnet 对等节点可访问的设备回环端口
      tcp: [8080]
      udp: [41641]
    exit-node: ''       # 出口节点 IP/名称或 auto:any，默认不用
    exit-node-allow-lan-access: false # 用出口节点时仍访问局域网，默认 false
    dialer-proxy: ''    # 节点自身的流式连接经此拨出，WireGuard UDP 套接字仍在设备上
    interface-name: ''  # 节点出站接口，默认随顶层
    routing-mark: 0     # 节点路由标记，默认随顶层
```

## 说明

- 占位值包括 `example.com`、订阅地址、用户名密码与密钥。
- 配置配方（`compose`）是单独的文件格式，不能与 profile 的其他顶层键写在一起，见[配置配方](../config/compose.md)。
