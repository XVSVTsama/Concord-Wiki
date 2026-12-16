---
description: "安装 Concord：各平台预编译构建下载、从源码构建与 Android 库集成。"
---

# 安装

Concord 提供预编译构建，也可以从源码构建。Android 形式为库 `libconcord.so`，由嵌入应用集成，不单独安装。

## 平台

| 平台 | 架构 | 形式 |
|---|---|---|
| macOS | arm64、x86_64 | 可执行文件 `concord` |
| Linux | arm64、x86_64 | 可执行文件 `concord` |
| Windows | arm64、x86_64 | 可执行文件 `concord.exe` |
| Android | arm64、armv7、x86_64 | 库 `libconcord.so` |

Linux 构建需要 glibc。macOS 构建需要 macOS 13 或更高版本。二进制未签名，macOS 构建未经公证。

## 下载预编译构建

<div class="dl-box" id="concord-downloads">
<p>正在获取最新版本……<a href="https://github.com/concord-net/concord/releases">Releases</a> 提供 <code>SHA256SUMS</code> 与各系统、CPU 的构建。</p>
</div>

每个构建有两种形式：

- 单独的可执行文件：运行配置所需即此文件；启用 `mesh.tailscale` 时除外，见下。
- 压缩包：可执行文件加 Tailscale 库。

发布标签中的重建号在文件名中用点分隔。如 `v0.1.0+1` 的 Linux x86_64 可执行文件为 `concord-v0.1.0.1-x86_64-unknown-linux-gnu`，压缩包为 `concord-v0.1.0.1-x86_64-unknown-linux-gnu.tar.gz`。Windows 可执行文件以 `.exe` 结尾，压缩包以 `.zip` 结尾。各版本变更见仓库的 `CHANGELOG.md`。

使用 `mesh.tailscale` 时，还需要与可执行文件放在同一目录的 Tailscale 库，压缩包中附带；单独的可执行文件不附带。Concord 校验库的哈希。

## 校验下载

`SHA256SUMS` 列出各文件名的 SHA256 摘要。

Linux 或 macOS：

```sh
shasum -a 256 <文件>
```

Windows PowerShell：

```powershell
Get-FileHash <文件> -Algorithm SHA256
```

Linux 与 macOS 上，下载的可执行文件需加执行权限：

```sh
chmod +x <文件>
```

macOS 上经浏览器下载的文件（及从中解压的内容）带隔离属性，Gatekeeper 会在首次运行时阻止。

```sh
xattr -d com.apple.quarantine <文件>
```

## 从源码构建

```sh
git clone https://github.com/concord-net/concord
cd concord
cargo build --release -p concord-desktop
```

可执行文件生成在 `target/release/concord`（Windows 为 `concord.exe`）。Rust 工具链版本由仓库的 `rust-toolchain.toml` 固定。

Windows 构建还需要：

- CMake、MSVC 构建工具与 LLVM（提供 `libclang`）；
- x86_64 需要 NASM；
- ARM64 需要 `clang-cl` 与 Ninja。

Tailscale 库的构建需要 `crates/tsnet/go/go.mod` 的 `toolchain` 行所指的 Go 版本，以及 cgo 的 C 编译器（macOS 用 clang，Windows 用 MinGW）。缺失时构建给出警告，Concord 在无 Tailscale 的情况下运行。

Android 的 `libconcord.so` 由嵌入应用用 Android NDK 构建。

见[运行与服务](run.md)。
