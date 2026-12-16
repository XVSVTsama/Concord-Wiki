# Concord 文档

!!! warning "非官方声明"
    本站为**第三方非官方文档**，与 [concord-net/concord](https://github.com/concord-net/concord) 官方项目无隶属关系，未经其背书。内容由第三方整理，可能滞后或有误；字段与行为请以官方仓库与源码为准。

Concord 是用 Rust 编写的代理内核。它读取 Clash 格式的配置文件（profile），按路由规则把连接经代理组送往出站协议，既可独立运行，也可由应用程序嵌入并通过控制 API 驱动。

## 主要能力

- **Clash 配置**：路由规则、代理组（包括 `smart` 组）、代理集合、规则集合与 DNS 配置。无法构建或不受支持的节点会被单独搁置并给出结构化警告，配置文件其余部分照常加载；用 `concord -t` 可查看这些警告。
- **HTTPS 拦截（MITM）与模块兼容**：可对指定主机做 MITM，支持请求头、URL 与正文重写（`jq` 过滤、Map Local、请求体 mock）、QuickJS 脚本（`http-request`、`http-response`、`rule`、`dns`）、`URL-REGEX`、`USER-AGENT`、`SCRIPT` 规则与 REJECT 变体，并可直接读取 Surge `.sgmodule`、Loon 插件、Quantumult X 片段与 Stash `.stoverride` 模块。详见 [MITM](config/mitm.md)。
- **出站协议与服务端入站**：出站包括 Shadowsocks、ShadowsocksR、VMess、VLESS（REALITY）、Trojan、AnyTLS、Snell（至 v6）、Hysteria、Hysteria2、TUIC、ShadowQUIC、mieru、WireGuard（AmneziaWG 选项）、OpenVPN、MASQUE、Tailscale（见 [Mesh](config/mesh.md)）、NaiveProxy、Gost relay、SSH、SOCKS5 与 HTTP，传输层含 WebSocket、gRPC、HTTP/2、HTTPUpgrade、xhttp、ShadowTLS、JLS、gost-plugin 与 sing-mux，并支持 ECH 与浏览器 TLS 指纹。同一可执行文件还可通过 `listeners` 运行协议服务端入站。
- **内置 TUN**：原生 Rust 用户态 TCP/IP 栈（CUBIC、Reno、BBR），支持 macOS、Linux、Windows 与 Android；另有 mixed、HTTP、SOCKS、redirect 与 TProxy 监听。详见 [入站](config/inbound/index.md)。
- **控制与嵌入 API**：JSON-RPC 2.0（含实时流），以及供 metacubexd、zashboard、yacd 等面板使用的 Clash REST API。详见 [API](api.md)。

## 平台

| 平台 | 架构 | 形式 |
|---|---|---|
| macOS | arm64、x86_64 | 可执行文件 `concord` |
| Linux | arm64、x86_64 | 可执行文件 `concord` |
| Windows | arm64、x86_64 | 可执行文件 `concord.exe` |
| Android | arm64、armv7、x86_64 | 库 `libconcord.so` |

预编译构建在 [Releases](https://github.com/concord-net/concord/releases) 发布，同时提供 `SHA256SUMS` 校验文件。Linux 构建需要 glibc，macOS 构建需要 macOS 13 或更高版本；二进制未签名，macOS 构建未经公证。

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
| `-c`、`--config <文件>` | 要运行的配置文件（默认：主目录下的 `config.yaml`） |
| `-d`、`--directory <目录>` | 主目录（默认：`~/.config/concord`） |
| `-h`、`--help` | 显示选项 |

`run` 会加载配置、打开配置声明的监听（`mixed-port`、`port`、`socks-port`、`redir-port`、`tproxy-port`、`tun`、`listeners`、`tunnels`、`ss-config`、`vmess-config`），并按配置的 `log-level` 把日志输出到标准错误。Ctrl-C 或 SIGTERM 停止运行；macOS 与 Linux 上 SIGHUP 重新读取配置。TUN 需要平台创建设备与修改路由所需的权限。

主目录（`-d`）存放工作副本 `config.yaml`、代理集合与规则集合缓存以及 Geo 数据。每次启动与重载时，`-c` 指定的文件会替换这份工作副本，请编辑 `-c` 文件本身。

### 校验配置

只校验、不运行，并以 JSON 输出警告：

```sh
concord -t -c config.yaml
```

输出形如 `{"warnings": [{"level", "code", "path", "message"}]}`，其中 `level` 为 `warning` 表示该项会改变行为，`info` 表示其余提示；配置无法加载时输出 `{"error": "..."}` 并以状态码 1 退出。加 `--android` 按 Android 构建的加载方式校验。

## 文档导航

- [配置](config/index.md)：配置文件结构总览与最小示例。
- [全局配置](config/general.md)：顶层标量字段、外部控制、Geo 数据与内存看门狗。
- [DNS](config/dns/index.md)、[域名嗅探](config/sniff/index.md)：解析与嗅探配置。
- [入站](config/inbound/index.md)：代理端口、TUN 与 `listeners` 服务端入站。
- [出站代理](config/proxies/index.md)、[代理集合](config/proxy-providers/index.md)、[代理组](config/proxy-groups/index.md)：节点、集合与选路组。
- [路由规则](config/rules/index.md)、[规则集合](config/rule-providers/index.md)、[子规则](config/sub-rule.md)、[流量隧道](config/tunnels.md)：分流与转发。
- [MITM](config/mitm.md)、[Mesh](config/mesh.md)、[NTP](config/ntp/index.md)、[实验性配置](config/experimental.md)。
- [API](api.md)：控制 API。

源码与发布：[concord-net/concord](https://github.com/concord-net/concord)。
