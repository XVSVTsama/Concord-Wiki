# <span class="concord-new-title">HTTPS 解密</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

```text
[MITM]
hostname = %APPEND% -ads.example.com, *.example.com
SKIP-SERVER-CERT-VERIFY = true
```

`hostname` 为要求解密的 HTTPS 主机，键名不区分大小写，省略的键对应的配置设置保持不变。

## <span class="concord-new-title">hostname</span> {#hostname}

```text
hostname = %APPEND% -ads.example.com, *.example.com
hostname = %INSERT% api.example.com
hostname = %APPEND% cdn?.example.com, api.example.com:8443
```

主机列表（主机语法同配置的 `hostname`，[MITM](../../hostname.md#hostname-语法)），条目进入配置 `mitm.hostname`、位置由值首标记决定，同标记的行按模块顺序与行序排列，本键条目同时决定 `skip-server-cert-verify` 适用的主机范围。列表按首个匹配项决定结果；排除项须放在覆盖它的宽规则之前，否则宽规则会先命中并遮住排除。

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
hostname = %INSERT% api.example.com
```

条目排在配置 `hostname` 之后、其他模块的追加行之前。

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
hostname = %APPEND% -ads.example.com, *.example.com
hostname = cdn.example.com
```

`%APPEND%` 或不带标记的条目排在配置 `hostname` 与全部 `%INSERT%` 行之后。

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
hostname-disabled = %INSERT% ads.example.com
hostname-disabled = %APPEND% tracker.example.com
hostname-disabled = cdn.example.com
```

主机列表（主机语法同 [`hostname`](#hostname)），条目跟在配置 `mitm.hostname-disabled` 之后，值首标记不改变位置，同键多行按行序累积；与最终 `hostname` 中完全相同的条目（包括 `-` 排除标记与端口）不再生效。

## <span class="concord-new-title">h2</span> {#h2}

```text
h2 = true
```

值为 `true`（不区分大小写，任一模块写 `h2 = true` 结果相同）时合并结果的 `mitm.h2` 开启、对客户端提供 HTTP/2，值为其他内容或省略时配置 `mitm.h2` 保持不变；与 `hostname` 相互独立，不增删要求解密的主机。

## skip-server-cert-verify {#skip-server-cert-verify}

```text
hostname = %APPEND% -ads.example.com, *.example.com
skip-server-cert-verify = true
```

值为 `true`（不区分大小写）时，本模块 [`hostname`](#hostname) 中排除条目与 `*` 条目之外的条目命中的主机不校验上游服务器证书。

这些主机进入配置 `mitm.skip-server-cert-verify-hostname`，跟在配置对应列表之后。

值为其他内容或省略时，不新增免校验主机。

范围只及本模块 `hostname` 的条目，不改变配置 `mitm.skip-server-cert-verify` 本身。

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
client-source-address = %INSERT% 192.168.1.0/24
client-source-address = %APPEND% 10.0.0.0/8
client-source-address = 172.16.0.0/12
```

地址/CIDR 列表（每一项为地址或 CIDR，`-` 前缀表示排除），条目跟在配置 `mitm.client-source-address` 之后，值首标记不改变位置，同键多行按行序累积；最终列表非空时只为这些来源的客户端解密。
