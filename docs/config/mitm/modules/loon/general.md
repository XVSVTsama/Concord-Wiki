# <span class="concord-new-title">[General]</span> 别名与差异 <span class="concord-new-badge">✦ Concord 新增</span> {#general-aliases}

`[General]` 的键同 Surge，另有以下别名，别名与所指键含义相同：

| 别名 | 同 |
|---|---|
| `doh-server`、`doh3-server`、`doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

与 Surge 的差异为：

- 未带 `%INSERT%`/`%APPEND%` 标记的列表位于配置对应列表之后。
- `dns-server` 与加密 DNS 同时给出时，两者都在 `dns.nameserver` 中。
- `h3://…` 是 HTTP/3 的 DoH 服务器写法。
