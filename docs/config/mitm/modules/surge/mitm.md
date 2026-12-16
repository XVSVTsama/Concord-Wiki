# <span class="concord-new-title">`[MITM]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

`hostname` 为要求解密的 HTTPS 主机。省略的键对应的配置设置保持不变。

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

键如下：

| 键（值类型） | 说明 |
|---|---|
| `hostname`（主机列表） | 本模块要求解密的主机 |
| `hostname-disabled`（主机列表） | 这些条目不在最终 `hostname` 中 |
| `h2`（`true`） | 对客户端提供 HTTP/2 |
| `skip-server-cert-verify`（`true`） | 不校验本模块 `hostname` 命中的上游服务器证书 |
| `client-source-address`（地址/CIDR 列表） | 只为这些来源的客户端解密 |

`hostname` 的主机语法同配置的 `hostname`（[MITM](../../index.md)）。
标记与 `hostname` 在最终列表中的位置：

| 标记 | 位置 |
|---|---|
| `%INSERT%` | 配置 `hostname` 之后、其他模块的追加行之前 |
| `%APPEND%` 或不带标记 | 配置 `hostname` 与全部 `%INSERT%` 行之后 |

`hostname-disabled` 与 `client-source-address` 不分标记，
一律跟在配置对应列表之后。

`h2` 与 `skip-server-cert-verify` 的值为 `true`（不区分大小写）。
`skip-server-cert-verify` 适用的主机为本模块 `hostname` 中
排除条目与 `*` 条目之外的条目命中的主机。
