# <span class="concord-new-title">MITM 键</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm-keys}

### <span class="concord-new-title">键形</span> {#key-form}

```text
hostname = *.example.com
```

形式为 `键 = 值`。键名不分大小写。

### <span class="concord-new-title">裸行或 `[mitm]` 段</span> {#bare-or-mitm}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`、`skip_validating_cert` 与 `skip_src_ip` 位于裸行或 `[mitm]` 段内。

### <span class="concord-new-title">`[mitm]` 段内</span> {#in-mitm-section}

其余键位于 `[mitm]` 段内。

### <span class="concord-new-title">省略的键</span> {#omitted-key}

省略的键对应的配置设置保持不变。

## <span class="concord-new-title">`hostname`</span> {#hostname}

```text
hostname = *.example.com, api.example.org, -ads.example.com
hostname = api.example.org:8443
```

### <span class="concord-new-title">主机列表</span> {#hostname-list}

取值是逗号分隔的主机列表。条目语法同配置的 [`hostname`](../../index.md#hostname)。

### <span class="concord-new-title">`*`、`?` 通配</span> {#hostname-wildcard}

```text
hostname = *.example.com
hostname = api?.example.org
```

`*` 与 `?` 是通配符。

### <span class="concord-new-title">`-` 前缀</span> {#hostname-exclude}

```text
hostname = *.example.com, -ads.example.com
```

`-` 前缀排除该条目。

### <span class="concord-new-title">`:端口` 后缀</span> {#hostname-port}

```text
hostname = api.example.org:8443
```

`:端口` 后缀限定端口。

### <span class="concord-new-title">默认</span> {#hostname-default}

默认是空。本片段不增加要解密的主机。

### <span class="concord-new-title">`mitm.hostname`</span> {#hostname-target}

条目落入 `mitm.hostname`，与配置自身的条目合并。写进来的 HTTPS 主机被解密。

### <span class="concord-new-title">合并位置标记</span> {#hostname-marks}

值首可带 `%INSERT%`、`%APPEND%` 标记。标记决定条目在合并列表中的位置，见下两节。

### <span class="concord-new-title">多行累积</span> {#hostname-accumulate}

多个 `hostname` 行的条目按行序累积。

### <span class="concord-new-title">免校验范围</span> {#hostname-verify-range}

本键的条目同时是 `skip_validating_cert` 与 `skip-server-cert-verify` 免校验的主机范围。

### <span class="concord-new-title">`%INSERT%`</span> {#insert}

```text
hostname = %INSERT% *.example.com
```

`%INSERT%` 的条目位于配置 `hostname` 之后、其他模块的追加行之前。

### <span class="concord-new-title">`%APPEND%`</span> {#append}

```text
hostname = %APPEND% *.example.com
```

`%APPEND%` 或不带标记的条目位于配置 `hostname` 与全部 `%INSERT%` 行之后。

## <span class="concord-new-title">`skip_validating_cert`</span> {#skip-validating-cert}

```text
skip_validating_cert = true
```

### <span class="concord-new-title">`true`</span> {#skip-validating-cert-true}

`true` 不分大小写，免校验。其他值不免校验。

### <span class="concord-new-title">默认</span> {#skip-validating-cert-default}

默认不免校验。上游服务器证书按配置的设置校验。

### <span class="concord-new-title">免校验主机</span> {#skip-validating-cert-hosts}

写 `true` 时，本片段 `hostname` 中排除条目与全 `*` 条目之外的条目命中的主机，落入 `mitm.skip-server-cert-verify-hostname`。这些主机的上游服务器证书不校验。

### <span class="concord-new-title">全 `*` 条目</span> {#skip-validating-cert-star}

`*` 条目本身不产生免校验的主机。

### <span class="concord-new-title">与 `skip-server-cert-verify` 同一开关</span> {#skip-validating-cert-switch}

与 `skip-server-cert-verify` 是同一个开关。任一键写 `true` 即免校验，另一键写其他值不抵消。

## <span class="concord-new-title">`skip_src_ip`</span> {#skip-src-ip}

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

### <span class="concord-new-title">IP 列表</span> {#skip-src-ip-list}

取值是逗号分隔的 IP 列表。空条目不计。

### <span class="concord-new-title">默认</span> {#skip-src-ip-default}

默认是空。不按来源排除。

### <span class="concord-new-title">`mitm.client-source-address`</span> {#skip-src-ip-target}

所列每个地址作为一条 `-` 排除条目落入 `mitm.client-source-address`。与 `client-source-address` 键的条目按行序合并。

### <span class="concord-new-title">所列来源</span> {#skip-src-ip-sources}

来源为所列地址的客户端不解密。其余来源的判定同 `client-source-address`。

## <span class="concord-new-title">`hostname-disabled`</span> {#hostname-disabled}

```text
[mitm]
hostname-disabled = ads.example.com
```

### <span class="concord-new-title">主机列表</span> {#hostname-disabled-list}

取值是逗号分隔的主机列表。条目语法同 `hostname`。

### <span class="concord-new-title">默认</span> {#hostname-disabled-default}

默认是空。不停用任何条目。

### <span class="concord-new-title">`mitm.hostname-disabled`</span> {#hostname-disabled-target}

条目落入 `mitm.hostname-disabled`，跟在配置对应列表之后。值首的 `%APPEND%`、`%INSERT%` 标记不改变位置。

### <span class="concord-new-title">完全相同的条目</span> {#hostname-disabled-identical}

```text
hostname = ads.example.com
hostname-disabled = ads.example.com
```

合并后的 `hostname` 中，与本键条目完全相同的条目不再生效。完全相同包括 `-` 排除标记与端口。

### <span class="concord-new-title">仅被覆盖的条目</span> {#hostname-disabled-covered}

仅被本键条目覆盖、写法不同的 `hostname` 条目仍生效。

### <span class="concord-new-title">多行累积</span> {#hostname-disabled-accumulate}

多个本键行的条目按行序累积。

## <span class="concord-new-title">`h2`</span> {#h2}

```text
[mitm]
h2 = true
```

### <span class="concord-new-title">`true`</span> {#h2-true}

`true` 不分大小写，开启。其他值不开启。

### <span class="concord-new-title">默认</span> {#h2-default}

默认本片段不开启。`mitm.h2` 保持配置的设置。

### <span class="concord-new-title">`mitm.h2`</span> {#h2-target}

写 `true` 时落入 `mitm.h2`，对客户端提供 HTTP/2。对服务器始终提供 HTTP/2。

### <span class="concord-new-title">不关闭配置的 `h2`</span> {#h2-no-off}

本键只决定本片段是否开启。不关闭配置中已经开启的 `h2`。

## <span class="concord-new-title">`skip-server-cert-verify`</span> {#skip-server-cert-verify}

```text
[mitm]
skip-server-cert-verify = true
```

### <span class="concord-new-title">`true`</span> {#skip-server-cert-verify-true}

`true` 不分大小写，免校验。其他值不免校验。

### <span class="concord-new-title">默认</span> {#skip-server-cert-verify-default}

默认不免校验。上游服务器证书按配置的设置校验。

### <span class="concord-new-title">免校验主机</span> {#skip-server-cert-verify-hosts}

写 `true` 时，本片段 `hostname` 中排除条目与全 `*` 条目之外的条目命中的主机，落入 `mitm.skip-server-cert-verify-hostname`。这些主机的上游服务器证书不校验。

### <span class="concord-new-title">与 `skip_validating_cert` 同一开关</span> {#skip-server-cert-verify-switch}

与 `skip_validating_cert` 同效、同一个开关。两键中任一写 `true` 即免校验，另一键写其他值不抵消。

## <span class="concord-new-title">`client-source-address`</span> {#client-source-address}

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

### <span class="concord-new-title">来源列表</span> {#client-source-address-list}

取值是逗号分隔的来源地址或 CIDR 列表。`-` 前缀为排除。

### <span class="concord-new-title">默认</span> {#client-source-address-default}

默认是空。全部来源的客户端都可解密。

### <span class="concord-new-title">`mitm.client-source-address`</span> {#client-source-address-target}

条目落入 `mitm.client-source-address`，跟在配置对应列表之后。值首的 `%APPEND%`、`%INSERT%` 标记不改变位置。

### <span class="concord-new-title">空值行</span> {#client-source-address-empty}

空值行不增加条目。

### <span class="concord-new-title">非空列表</span> {#client-source-address-nonempty}

列表非空时，只为命中的来源的客户端解密。`-` 条目命中的来源不解密。

### <span class="concord-new-title">与 `skip_src_ip` 合并</span> {#client-source-address-merge}

`skip_src_ip` 的地址作为排除条目并入同一列表。合并顺序按各行在片段中的位置计。
