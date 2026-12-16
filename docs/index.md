---
hide:
  - navigation
  - toc
description: "Concord 内核非官方文档：安装、配置语法与完整配置参考，涵盖入站、出站、代理组、DNS、规则、MITM、Mesh 与 API。"
---

# Concord 非官方文档

<div id="proj-hero-slot"></div>

!!! warning "非官方声明"
    本站为**第三方非官方文档**，与 [concord-net/concord](https://github.com/concord-net/concord) 官方项目无隶属关系，未经其背书。内容由第三方整理，可能滞后或有误；字段与行为请以官方仓库与源码为准。

## 如何阅读本站 {#how-to-read}

本站以 [Meta-Docs](https://github.com/MetaCubeX/Meta-Docs) 的 mihomo 配置文档为基础，经 Concord 源码核对改写，并加入 Concord 自有内容。带 <span class="concord-new-badge">✦ Concord 新增</span> 徽章、标题为紫色的页面或章节，是 Concord 相对 mihomo 全新增加的重要内容（如 MITM、JSON-RPC API、内存看门狗）；带 <span class="concord-new-badge">✦ Concord 架构</span> 徽章的，是 mihomo 有对应概念、但 Concord 架构性重做的内容（如 Mesh）；带 <span class="concord-new-badge">✦ Concord 引入</span> 徽章的，是既有概念、协议或策略名被 Concord 引入、mihomo 没有的内容（如 NaiveProxy 与 gost-relay 协议、smart 代理组、REJECT 变体）；小的新增字段与行为变动不标记。紫色的字段标题表示该字段为 Concord 独有，或其语义（含架构性语义变化）、实际行为与 mihomo 对应字段有足够差异；与某个通用字段语义相同的字段，颜色随该通用字段——通用字段为紫色时同样标紫，为全局色时保持全局色。

Concord 是用 Rust 编写的代理内核。

它读取 Clash 格式的配置文件（profile），按路由规则经代理组连接出站。可独立运行，也可由应用程序嵌入，并通过控制 API 驱动。

## 主要能力

- **Clash 配置**：路由规则、代理组、代理集合、规则集合与 DNS。代理组可选 `select`、`url-test`、`fallback`、`load-balance`、`smart`。

    无法构建或不受支持的节点单独搁置，并给出结构化警告。其余配置照常加载。警告可用 `concord -t` 查看。
- **HTTPS 拦截（MITM）与模块兼容**：对指定主机做 MITM。支持请求头、URL 与正文重写，包括 `jq` 过滤、Map Local、请求体 mock。

    支持 QuickJS 脚本（`http-request`、`http-response`、`rule`、`dns`）、`URL-REGEX`、`USER-AGENT`、`SCRIPT` 规则与 REJECT 变体。可直接读取 Surge `.sgmodule`、Loon 插件、Quantumult X 片段与 Stash `.stoverride` 模块。详见 [MITM](config/mitm/index.md)。
- **出站协议与服务端入站**：出站包括 Shadowsocks、ShadowsocksR、VMess、VLESS（REALITY）、Trojan、AnyTLS、Snell（至 v6）、Hysteria、Hysteria2、TUIC、ShadowQUIC、mieru、WireGuard（AmneziaWG 选项）、OpenVPN、MASQUE、Tailscale（见 [Mesh](config/mesh/tailscale.md)）、NaiveProxy、Gost relay、SSH、SOCKS5 与 HTTP；传输层含 WebSocket、gRPC、HTTP/2、HTTPUpgrade、xhttp、ShadowTLS、JLS、gost-plugin 与 sing-mux，支持 ECH 与浏览器 TLS 指纹。另有 `direct`、`reject`、`dns`、`rematch` 特殊出站。

    同一可执行文件还可通过 `listeners` 运行协议服务端入站，包括 Shadowsocks、VMess、VLESS（Vision）、Trojan、AnyTLS、TUIC、Hysteria2（masquerade）、ShadowTLS v1–v3、sing-mux 与 Mux.Cool。
- **内置 TUN**：原生 Rust 用户态 TCP/IP 栈，支持 CUBIC、Reno、BBR。支持 macOS、Linux、Windows 与 Android。

    另有 mixed、HTTP、SOCKS、redirect 与 TProxy 监听。详见 [入站](config/inbound/index.md)。
- **控制与嵌入 API**：JSON-RPC 2.0（含实时流），以及供 metacubexd、zashboard、yacd 等面板使用的 Clash REST API。详见 [API](api.md)。

性能数据与测法见官方 [performance 文档](https://github.com/concord-net/concord/blob/main/docs/performance.md)。

## 平台

| 平台 | 架构 | 形式 |
|---|---|---|
| macOS | arm64、x86_64 | 可执行文件 `concord` |
| Linux | arm64、x86_64 | 可执行文件 `concord` |
| Windows | arm64、x86_64 | 可执行文件 `concord.exe` |
| Android | arm64、armv7、x86_64 | 库 `libconcord.so` |

预编译构建在 [Releases](https://github.com/concord-net/concord/releases) 发布，同时提供 `SHA256SUMS` 校验文件。

Linux 构建需要 glibc。macOS 构建需要 macOS 13 或更高版本。二进制未签名，macOS 构建未经公证。

使用 `mesh.tailscale` 时，还需要与可执行文件放在同一目录的 Tailscale 库。Releases 的压缩包中附带该库，单独的可执行文件不附带。

## 快速开始

### 构建

```sh
git clone https://github.com/concord-net/concord
cd concord
cargo build --release -p concord-desktop
```

可执行文件生成在 `target/release/concord`（Windows 为 `concord.exe`）。Rust 工具链版本由仓库的 `rust-toolchain.toml` 固定，`rustup` 会在首次使用时安装。

### 运行

```sh
target/release/concord run -c config.yaml
```

| 选项 | 说明 |
|---|---|
| `-c`、`-f`、`--config <文件>` | 要运行的配置文件（默认：主目录下的 `config.yaml`） |
| `-d`、`--directory <目录>` | 主目录（默认：`~/.config/concord`） |
| `--memory-watchdog` | 启用进程内存看门狗 |
| `--memory-limit <字节>` | 以固定内存上限启用看门狗，单位为字节 |
| `--memory-safety-margin <字节>` | 看门狗的安全余量，单位为字节 |
| `--memory-report-only` | 看门狗仅报告，不关闭连接 |
| `-h`、`--help` | 显示选项 |

`run` 加载配置，打开配置声明的监听：`mixed-port`、`port`、`socks-port`、`redir-port`、`tproxy-port`、`tun`、`listeners`、`tunnels`、`ss-config`、`vmess-config`。日志按 `log-level` 输出到标准错误。

Ctrl-C 或 SIGTERM 停止运行。macOS 与 Linux 上，SIGHUP 重新读取配置；新配置校验失败时，继续使用原配置。TUN 需要创建设备与修改路由的权限。

主目录（`-d`）存放工作副本 `config.yaml`、代理集合与规则集合缓存、Geo 数据。

每次启动与重载时，`-c` 指定的文件会替换工作副本。请编辑 `-c` 文件本身，不要编辑工作副本。

### 校验配置

只校验、不运行，警告以 JSON 输出：

```sh
concord -t -c config.yaml
```

输出形如 `{"warnings": [{"level", "code", "path", "message"}]}`。

`level` 为 `warning` 表示该项会改变行为，`info` 表示其余提示。配置无法加载时输出 `{"error": "..."}`，以状态码 1 退出。加 `--android` 按 Android 构建的加载方式校验。

## 文档导航

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } __入门__

    ---

    安装、运行与服务、客户端与面板、常见问题。

    [:octicons-arrow-right-24: 进入入门](startup/install.md)

-   :material-cog:{ .lg .middle } __配置__

    ---

    全局、DNS、入站、出站代理、代理组与路由规则的字段说明；手册含配置语法与完整示例。

    [:octicons-arrow-right-24: 查看配置](config/index.md) · [完整示例](handbook/example.md)

-   :material-shield-lock:{ .lg .middle } __MITM__ <span class="concord-new-badge">✦ Concord 新增</span>

    ---

    HTTPS 拦截、重写、脚本与 Surge/Loon/Quantumult X/Stash 模块兼容。

    [:octicons-arrow-right-24: 查看 MITM](config/mitm/index.md)

-   :material-lan:{ .lg .middle } __Mesh__ <span class="concord-new-badge">✦ Concord 架构</span>

    ---

    整机加入 tailnet 并接管路由的架构性形态。

    [:octicons-arrow-right-24: 查看 Mesh](config/mesh/index.md)

-   :material-api:{ .lg .middle } __控制 API__

    ---

    JSON-RPC 2.0 与 Clash REST API，驱动配置、连接、流量与日志。

    [:octicons-arrow-right-24: 查看 API](api.md)

-   :material-book-open-variant:{ .lg .middle } __如何阅读本站__

    ---

    来源声明与紫调徽章的含义：新增、架构与引入三类标记。

    [:octicons-arrow-right-24: 阅读说明](#how-to-read)

</div>

源码与发布：[concord-net/concord](https://github.com/concord-net/concord)。

本页与入门区译改自 concord-net/concord 的 `README.md` 与 `docs/usage.md`（提交 `62ba5f98e7de41dc517dc0166fa4b15f241a26c4`），2026-12-16 翻译改写，依 [GPL-3.0-or-later](https://github.com/XVSVTsama/Concord-Wiki/blob/main/LICENSE) 发布。配置文档整理改写自 [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs)，其权利归原作者所有。
