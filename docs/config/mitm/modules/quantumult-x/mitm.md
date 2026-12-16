# <span class="concord-new-title">MITM 键</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm-keys}

键名不分大小写。裸行 MITM 键如下；`hostname` 在 `[mitm]` 段内同样生效：

| 键 | 取值 | 默认 |
|---|---|---|
| `hostname` | 逗号分隔的主机列表 | 空 |
| `skip_validating_cert` | `true` / 其他 | 不免校验 |
| `skip_src_ip` | 逗号分隔的 IP 列表 | 空 |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

- `hostname` 是要解密的主机。
- `skip_validating_cert` 写 `true` 时，只免校验本片段 `hostname`
  命中的主机，`*` 条目不计入；写其他值时不免校验。
- `skip_src_ip` 所列来源的客户端不解密。

以下键位于 `[mitm]` 段内：

| 键 | 取值 | 默认 |
|---|---|---|
| `hostname-disabled` | 逗号分隔的主机列表 | 空 |
| `h2` | `true` / 其他 | 关 |
| `skip-server-cert-verify` | `true` / 其他 | 不免校验 |
| `client-source-address` | 逗号分隔的来源列表 | 空（全部） |

- 合并后的 `hostname` 不包含 `hostname-disabled` 的条目。
- `h2` 写 `true` 时对客户端提供 HTTP/2。
- `skip-server-cert-verify` 与 `skip_validating_cert` 同效。
- `client-source-address` 只为这些来源的客户端解密，
  `-` 前缀为排除。
