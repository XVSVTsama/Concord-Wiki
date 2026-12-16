---
description: "Installing Concord: prebuilt downloads for each platform, building from source and Android library integration."
---

# Installation

Concord provides prebuilt builds, and can also be built from source. The Android form is the library `libconcord.so`, integrated by the embedding application; it is not installed separately.

## Platforms

| Platform | Architectures | Form |
|---|---|---|
| macOS | arm64, x86_64 | Executable `concord` |
| Linux | arm64, x86_64 | Executable `concord` |
| Windows | arm64, x86_64 | Executable `concord.exe` |
| Android | arm64, armv7, x86_64 | Library `libconcord.so` |

Linux builds require glibc. macOS builds require macOS 13 or later. The binaries are unsigned, and the macOS builds are not notarized.

## Download a prebuilt build

<div class="dl-box" id="concord-downloads">
<p>Fetching the latest version… If it does not appear, go to <a href="https://github.com/concord-net/concord/releases">Releases</a> to download <code>SHA256SUMS</code> and the build for your system and CPU.</p>
</div>

Each build comes in two forms:

- Standalone executable: this file is all that is needed to run a configuration; except when `mesh.tailscale` is enabled, see below.
- Archive: the executable plus the Tailscale library.

The rebuild number in the release tag is separated by a dot in the file name. For example, the Linux x86_64 executable for `v0.1.0+1` is `concord-v0.1.0.1-x86_64-unknown-linux-gnu`, and the archive is `concord-v0.1.0.1-x86_64-unknown-linux-gnu.tar.gz`. The Windows executable ends in `.exe`, and the archive ends in `.zip`. For changes in each version, see the repository's `CHANGELOG.md`.

When using `mesh.tailscale`, the Tailscale library placed in the same directory as the executable is also required; it is included in the archive, but not with the standalone executable. After extracting, keep the library in the same directory as the executable; Concord verifies the library's hash.

## Verify the download

After downloading, verify the SHA256 first, and use the file only when it matches the digest for the corresponding file name in `SHA256SUMS`.

Linux or macOS:

```sh
shasum -a 256 <file>
```

Windows PowerShell:

```powershell
Get-FileHash <file> -Algorithm SHA256
```

On Linux and macOS, the downloaded executable needs execute permission:

```sh
chmod +x <file>
```

On macOS, files downloaded through a browser (and anything extracted from them) carry the quarantine attribute, and Gatekeeper blocks them on first run. Remove it before running:

```sh
xattr -d com.apple.quarantine <file>
```

## Build from source

```sh
git clone https://github.com/concord-net/concord
cd concord
cargo build --release -p concord-desktop
```

The executable is produced at `target/release/concord` (`concord.exe` on Windows). The Rust toolchain version is pinned by the repository's `rust-toolchain.toml`, and `rustup` installs it on first use. Release builds enable link-time optimisation and take several minutes.

A Windows build compiles BoringSSL from source and also requires:

- CMake, MSVC build tools, and LLVM (providing `libclang`);
- NASM for x86_64;
- `clang-cl` and Ninja for ARM64.

The Tailscale node is a Go library generated at build time: cargo leaves it in the build's `OUT_DIR`, and `cargo xtask dist` places it next to the core. Building it requires the Go version indicated by the `toolchain` line in `crates/tsnet/go/go.mod`, and a C compiler for cgo (clang on macOS, MinGW on Windows). If these are missing, the build prints a warning and Concord runs without Tailscale.

Android's `libconcord.so` is built by the embedding application with the Android NDK.

After installing, see [Running and services](run.md).
