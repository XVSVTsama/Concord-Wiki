---
hide:
  - navigation
  - toc
description: "Unofficial documentation for the Concord core: installation, configuration syntax and a complete configuration reference covering inbound, outbound, proxy groups, DNS, rules, MITM, Mesh and API."
---

# Concord Unofficial Documentation

<div id="proj-hero-slot"></div>

!!! warning "Unofficial notice"
    This is **third-party unofficial documentation**. It is not affiliated with or endorsed by the official [concord-net/concord](https://github.com/concord-net/concord) project. The content is compiled by a third party and may lag behind or contain errors; for fields and behaviour, the official repository and source code prevail.

## How to read this site {#how-to-read}

This site is based on the mihomo configuration documentation from [Meta-Docs](https://github.com/MetaCubeX/Meta-Docs), rewritten after checking it against the Concord source code, with Concord's own content added. Pages or sections with a <span class="concord-new-badge">✦ New in Concord</span> badge and a purple title are major content newly added in Concord relative to mihomo (such as MITM, the JSON-RPC API, and the memory watchdog); those with a <span class="concord-new-badge">✦ Concord Architecture</span> badge cover concepts that exist in mihomo but were architecturally reworked in Concord (such as Mesh); those with a <span class="concord-new-badge">✦ Introduced in Concord</span> badge cover existing concepts, protocols, or policy names introduced into Concord that mihomo does not have (such as the NaiveProxy and gost-relay protocols, the smart proxy group, and the REJECT variants); small new fields and behaviour changes are not marked. A purple field title means the field is unique to Concord, or its semantics (including architectural semantic changes) and actual behaviour differ enough from the corresponding mihomo field; a field with the same semantics as a common field takes that common field's colour — purple if the common field is purple, the global colour otherwise.

Concord is a proxy core written in Rust.

It reads Clash-format configuration files (profiles) and connects outbound through proxy groups according to the routing rules. It can run standalone, or be embedded by an application and driven through the control API.

## Main capabilities

- **Clash configuration**: routing rules, proxy groups, proxy providers, rule providers, and DNS. Proxy groups can be `select`, `url-test`, `fallback`, `load-balance`, or `smart`.

    Nodes that cannot be built or are unsupported are set aside individually with a structured warning. The rest of the configuration loads as usual. Warnings can be viewed with `concord -t`.
- **HTTPS interception (MITM) and module compatibility**: MITM for specified hosts. Supports request header, URL, and body rewriting, including `jq` filters, Map Local, and request body mocking.

    Supports QuickJS scripts (`http-request`, `http-response`, `rule`, `dns`), `URL-REGEX`, `USER-AGENT`, and `SCRIPT` rules and REJECT variants. It can read Surge `.sgmodule`, Loon plugins, Quantumult X snippets, and Stash `.stoverride` modules directly. See [MITM](config/mitm/index.md).
- **Outbound protocols and server inbounds**: Outbounds include Shadowsocks, ShadowsocksR, VMess, VLESS (REALITY), Trojan, AnyTLS, Snell (up to v6), Hysteria, Hysteria2, TUIC, ShadowQUIC, mieru, WireGuard (AmneziaWG options), OpenVPN, MASQUE, Tailscale (see [Mesh](config/mesh/tailscale.md)), NaiveProxy, Gost relay, SSH, SOCKS5, and HTTP; transports include WebSocket, gRPC, HTTP/2, HTTPUpgrade, xhttp, ShadowTLS, JLS, gost-plugin, and sing-mux, with support for ECH and browser TLS fingerprints. There are also the special outbounds `direct`, `reject`, `dns`, and `rematch`.

    The same executable can also run protocol server inbounds through `listeners`, including Shadowsocks, VMess, VLESS (Vision), Trojan, AnyTLS, TUIC, Hysteria2 (masquerade), ShadowTLS v1–v3, sing-mux, and Mux.Cool.
- **Built-in TUN**: A native Rust userspace TCP/IP stack supporting CUBIC, Reno, and BBR. Supports macOS, Linux, Windows, and Android.

    There are also mixed, HTTP, SOCKS, redirect, and TProxy listeners. See [Inbound](config/inbound/index.md).
- **Control and embedding API**: JSON-RPC 2.0 (including live streaming), and the Clash REST API used by dashboards such as metacubexd, zashboard, and yacd. See [API](api.md).

For performance figures and methodology, see the official [performance documentation](https://github.com/concord-net/concord/blob/main/docs/performance.md).

## Platforms

| Platform | Architectures | Form |
|---|---|---|
| macOS | arm64, x86_64 | Executable `concord` |
| Linux | arm64, x86_64 | Executable `concord` |
| Windows | arm64, x86_64 | Executable `concord.exe` |
| Android | arm64, armv7, x86_64 | Library `libconcord.so` |

Prebuilt builds are published in [Releases](https://github.com/concord-net/concord/releases), together with a `SHA256SUMS` checksum file.

Linux builds require glibc. macOS builds require macOS 13 or later. The binaries are unsigned, and the macOS builds are not notarized.

When using `mesh.tailscale`, the Tailscale library placed in the same directory as the executable is also required. The archives in Releases include this library; the standalone executable does not.

## Quick start

### Build

```sh
git clone https://github.com/concord-net/concord
cd concord
cargo build --release -p concord-desktop
```

The executable is produced at `target/release/concord` (`concord.exe` on Windows). The Rust toolchain version is pinned by the repository's `rust-toolchain.toml`, and `rustup` installs it on first use.

### Run

```sh
target/release/concord run -c config.yaml
```

| Option | Description |
|---|---|
| `-c`, `-f`, `--config <file>` | Configuration file to run (default: `config.yaml` in the home directory) |
| `-d`, `--directory <directory>` | Home directory (default: `~/.config/concord`) |
| `--memory-watchdog` | Enable the process memory watchdog |
| `--memory-limit <bytes>` | Enable the watchdog with a fixed memory limit, in bytes |
| `--memory-safety-margin <bytes>` | Safety margin for the watchdog, in bytes |
| `--memory-report-only` | Watchdog reports only, without closing connections |
| `-h`, `--help` | Show options |

`run` loads the configuration and opens the listeners declared in it: `mixed-port`, `port`, `socks-port`, `redir-port`, `tproxy-port`, `tun`, `listeners`, `tunnels`, `ss-config`, `vmess-config`. Logs are written to standard error according to `log-level`.

Ctrl-C or SIGTERM stops it. On macOS and Linux, SIGHUP re-reads the configuration; if the new configuration fails validation, the previous configuration continues to be used. TUN requires permission to create a device and modify routes.

The home directory (`-d`) holds the working copy `config.yaml`, proxy provider and rule provider caches, and Geo data.

On every start and reload, the file specified by `-c` replaces the working copy. Edit the `-c` file itself, not the working copy.

### Validate the configuration

Validate only, without running; warnings are output as JSON:

```sh
concord -t -c config.yaml
```

The output looks like `{"warnings": [{"level", "code", "path", "message"}]}`.

A `level` of `warning` means the item changes behaviour; `info` means other notices. If the configuration cannot be loaded, it outputs `{"error": "..."}` and exits with status code 1. Add `--android` to validate the way the Android build loads it.

## Documentation guide

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } __Getting started__

    ---

    Installation, running and services, clients and dashboards, and frequently asked questions.

    [:octicons-arrow-right-24: Go to getting started](startup/install.md)

-   :material-cog:{ .lg .middle } __Configuration__

    ---

    Field descriptions for general settings, DNS, inbound, outbound proxies, proxy groups, and routing rules; the handbook covers configuration syntax and a complete example.

    [:octicons-arrow-right-24: View configuration](config/index.md) · [Complete example](handbook/example.md)

-   :material-shield-lock:{ .lg .middle } __MITM__ <span class="concord-new-badge">✦ New in Concord</span>

    ---

    HTTPS interception, rewriting, scripts, and Surge/Loon/Quantumult X/Stash module compatibility.

    [:octicons-arrow-right-24: View MITM](config/mitm/index.md)

-   :material-lan:{ .lg .middle } __Mesh__ <span class="concord-new-badge">✦ Concord Architecture</span>

    ---

    The architectural form in which the whole machine joins the tailnet and takes over routing.

    [:octicons-arrow-right-24: View Mesh](config/mesh/index.md)

-   :material-api:{ .lg .middle } __Control API__

    ---

    JSON-RPC 2.0 and the Clash REST API, driving configuration, connections, traffic, and logs.

    [:octicons-arrow-right-24: View API](api.md)

-   :material-book-open-variant:{ .lg .middle } __How to read this site__

    ---

    The provenance statement and the meaning of the purple badges: the new, architecture, and introduced markers.

    [:octicons-arrow-right-24: Read the explanation](#how-to-read)

</div>

Source and releases: [concord-net/concord](https://github.com/concord-net/concord).

This page and the getting-started section are translated and adapted from concord-net/concord's `README.md` and `docs/usage.md` (commit `62ba5f98e7de41dc517dc0166fa4b15f241a26c4`), translated and rewritten on 2026-12-16, and published under [GPL-3.0-or-later](https://github.com/XVSVTsama/Concord-Wiki/blob/main/LICENSE). The configuration documentation is compiled and rewritten from [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs), whose rights belong to its original authors.
