# <span class="concord-new-title">HTTPS 解密</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

`hostname` 为要求解密的 HTTPS 主机。

省略的键对应的配置设置保持不变。键名不区分大小写。

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
SKIP-SERVER-CERT-VERIFY = true
```

## <span class="concord-new-title">hostname</span> {#hostname}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = %INSERT% api.example.com
hostname = %APPEND% cdn?.example.com, api.example.com:8443
```

主机列表，主机语法同配置的 `hostname`（[MITM](../../index.md#hostname-语法)）。

主机语法含 `*`、`?` 通配、`-` 排除与 `:端口` 后缀。

### <span class="concord-new-title">落点与顺序</span>

条目进入配置 `mitm.hostname`，位置由值首标记决定。

同标记的行按模块顺序与行序排列。

### <span class="concord-new-title">省略</span>

省略时配置 `mitm.hostname` 保持不变。

### <span class="concord-new-title">与 `skip-server-cert-verify` 的范围</span>

本键条目同时决定 `skip-server-cert-verify` 适用的主机范围。

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[MITM]
hostname = %INSERT% api.example.com
```

条目排在配置 `hostname` 之后、其他模块的追加行之前。

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = cdn.example.com
```

`%APPEND%` 或不带标记的条目排在配置 `hostname` 与全部 `%INSERT%` 行之后。

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
[MITM]
hostname-disabled = ads.example.com
hostname-disabled = %APPEND% tracker.example.com
```

主机列表，主机语法同 [`hostname`](#hostname)。

### <span class="concord-new-title">位置与多行</span>

```text
[MITM]
hostname-disabled = %INSERT% ads.example.com
hostname-disabled = %APPEND% tracker.example.com
hostname-disabled = cdn.example.com
```

条目跟在配置 `mitm.hostname-disabled` 之后。

值首的 `%INSERT%`、`%APPEND%` 不改变位置。

同键多行的条目按行序累积。

### <span class="concord-new-title">与最终 `hostname` 相同的条目</span>

与最终 `hostname` 中完全相同的条目不再生效，包括 `-` 排除标记与端口。

### <span class="concord-new-title">省略</span>

省略时配置 `mitm.hostname-disabled` 保持不变。

## <span class="concord-new-title">h2</span> {#h2}

```text
[MITM]
h2 = true
```

### <span class="concord-new-title">`h2 = true`</span>

值为 `true`（不区分大小写）时，合并结果的 `mitm.h2` 开启。

开启时对客户端提供 HTTP/2。

任一模块写 `h2 = true` 时结果相同。

### <span class="concord-new-title">其他值与省略</span>

值为其他内容或省略本键时，配置 `mitm.h2` 保持不变。

### <span class="concord-new-title">与 `hostname`</span>

`h2` 与 `hostname` 相互独立。

本键不增删要求解密的主机。

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

### <span class="concord-new-title">`skip-server-cert-verify = true`</span>

值为 `true`（不区分大小写）时，适用主机为本模块 [`hostname`](#hostname) 中排除条目与 `*` 条目之外的条目命中的主机。

这些主机的上游服务器证书不校验。

这些主机进入配置 `mitm.skip-server-cert-verify-hostname`，跟在配置对应列表之后。

### <span class="concord-new-title">其他值与省略</span>

值为其他内容或省略本键时，不新增免校验主机。

配置对应列表保持不变。

### <span class="concord-new-title">范围</span>

本键的范围只及本模块 `hostname` 的条目。

不改变配置 `mitm.skip-server-cert-verify` 本身。

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
[MITM]
client-source-address = 192.168.1.0/24, -192.168.1.10
client-source-address = %APPEND% 10.0.0.0/8
```

地址/CIDR 列表，每一项为地址或 CIDR，`-` 前缀表示排除。

### <span class="concord-new-title">位置与多行</span>

```text
[MITM]
client-source-address = %INSERT% 192.168.1.0/24
client-source-address = %APPEND% 10.0.0.0/8
client-source-address = 172.16.0.0/12
```

条目跟在配置 `mitm.client-source-address` 之后。

值首的 `%INSERT%`、`%APPEND%` 不改变位置。

同键多行的条目按行序累积。

### <span class="concord-new-title">最终列表非空</span>

最终列表非空时，只为这些来源的客户端解密。

### <span class="concord-new-title">省略</span>

省略本键时配置 `mitm.client-source-address` 保持不变。
