# <span class="concord-new-title">MITM 键</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm-keys}

键名不分大小写，形式为 `键 = 值`。`hostname`、
`skip_validating_cert` 与 `skip_src_ip` 位于裸行或 `[mitm]`
段内；其余键位于 `[mitm]` 段内。省略的键对应的配置设置
保持不变。

| 键 | 位置 | 取值 | 默认 |
|---|---|---|---|
| `hostname` | 裸行、`[mitm]` | 逗号分隔的主机列表 | 空 |
| `skip_validating_cert` | 裸行、`[mitm]` | `true` / 其他 | 不免校验 |
| `skip_src_ip` | 裸行、`[mitm]` | 逗号分隔的 IP 列表 | 空 |
| `hostname-disabled` | `[mitm]` | 逗号分隔的主机列表 | 空 |
| `h2` | `[mitm]` | `true` / 其他 | 关 |
| `skip-server-cert-verify` | `[mitm]` | `true` / 其他 | 不免校验 |
| `client-source-address` | `[mitm]` | 逗号分隔的来源列表 | 空（全部） |

## <span class="concord-new-title">解密主机（hostname）</span> {#hostname}

取值：逗号分隔的主机列表，条目语法同配置的[`hostname`](../../index.md#hostname)：`*`、`?` 通配，`-` 前缀排除，`:端口` 后缀限定端口。默认：空，本片段不增加要解密的主机。

```text
hostname = *.example.com, api.example.org, -ads.example.com
```

条目落入 `mitm.hostname`，与配置自身的条目合并；写进来的
HTTPS 主机被解密。值首可带标记决定条目在合并列表中的位置：
`%INSERT%` 的条目位于配置 `hostname` 之后、其他模块的追加行
之前；`%APPEND%` 或不带标记的条目位于配置 `hostname` 与全部
`%INSERT%` 行之后。多个 `hostname` 行的条目按行序累积。
本键的条目同时是 `skip_validating_cert` 与
`skip-server-cert-verify` 免校验的主机范围。

## <span class="concord-new-title">跳过证书校验（skip_validating_cert）</span> {#skip-validating-cert}

取值：`true`（不分大小写）免校验；其他值不免校验。默认：不免校验，上游服务器证书按配置的设置校验。

```text
skip_validating_cert = true
```

写 `true` 时，本片段 `hostname` 中排除条目与全 `*` 条目之外
的条目命中的主机，落入
`mitm.skip-server-cert-verify-hostname`，这些主机的上游服务器
证书不校验；`*` 条目本身不产生免校验的主机。与
`skip-server-cert-verify` 是同一个开关：任一键写 `true` 即
免校验，另一键写其他值不抵消。

## <span class="concord-new-title">跳过解密的来源 IP（skip_src_ip）</span> {#skip-src-ip}

取值：逗号分隔的 IP 列表，空条目不计。默认：空，不按来源排除。

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

所列每个地址作为一条 `-` 排除条目落入
`mitm.client-source-address`，与 `client-source-address` 键的
条目按行序合并。来源为所列地址的客户端不解密；其余来源的
判定同 `client-source-address`。

## <span class="concord-new-title">停用的解密主机（hostname-disabled）</span> {#hostname-disabled}

取值：逗号分隔的主机列表，条目语法同 `hostname`。默认：空，不停用任何条目。

```text
[mitm]
hostname-disabled = ads.example.com
```

条目落入 `mitm.hostname-disabled`，跟在配置对应列表之后，
值首的 `%APPEND%`、`%INSERT%` 标记不改变位置。合并后的
`hostname` 中，与本键条目完全相同（包括 `-` 排除标记与
端口）的条目不再生效；仅被本键条目覆盖、写法不同的
`hostname` 条目仍生效。多个本键行的条目按行序累积。

## <span class="concord-new-title">对客户端启用 HTTP/2（h2）</span> {#h2}

取值：`true`（不分大小写）开启；其他值不开启。默认：本片段不开启，`mitm.h2` 保持配置的设置。

```text
[mitm]
h2 = true
```

写 `true` 时落入 `mitm.h2`，对客户端提供 HTTP/2；对服务器
始终提供 HTTP/2。本键只决定本片段是否开启，不关闭配置中
已经开启的 `h2`。

## <span class="concord-new-title">跳过服务器证书校验（skip-server-cert-verify）</span> {#skip-server-cert-verify}

取值：`true`（不分大小写）免校验；其他值不免校验。默认：不免校验，上游服务器证书按配置的设置校验。

```text
[mitm]
skip-server-cert-verify = true
```

与 `skip_validating_cert` 同效、同一个开关：写 `true` 时，
本片段 `hostname` 中排除条目与全 `*` 条目之外的条目命中的
主机落入 `mitm.skip-server-cert-verify-hostname`，这些主机的
上游服务器证书不校验。两键中任一写 `true` 即免校验，另一键
写其他值不抵消。

## <span class="concord-new-title">客户端来源地址（client-source-address）</span> {#client-source-address}

取值：逗号分隔的来源地址或 CIDR 列表，`-` 前缀为排除。默认：空，全部来源的客户端都可解密。

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

条目落入 `mitm.client-source-address`，跟在配置对应列表
之后，值首的 `%APPEND%`、`%INSERT%` 标记不改变位置；空值行
不增加条目。列表非空时，只为命中的来源的客户端解密，
`-` 条目命中的来源不解密。`skip_src_ip` 的地址作为排除条目
并入同一列表，合并顺序按各行在片段中的位置计。
