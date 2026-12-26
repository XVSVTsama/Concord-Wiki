# MITM 键 {#mitm-keys}

Quantumult X 片段用一组键配置 MITM：要解密的主机、主机禁用列表、上游证书校验、HTTP/2 开关以及允许解密的客户端来源。`hostname`、`skip_validating_cert`、`skip_src_ip` 可写在裸行或 `[mitm]` 段内；`hostname-disabled`、`h2`、`skip-server-cert-verify`、`client-source-address` 只在 `[mitm]` 段内读取。`skip_dst_ip` 不被采用，`p12`、`passphrase` 等由宿主管理的证书键会被忽略。

### 键形 {#key-form}

```text
hostname = *.example.com
```

键值行写成 `名 = 值`，键名不区分大小写，等号两侧的空白会在读取时去掉；缺少等号的行无法解析。

### 裸行或 `[mitm]` 段 {#bare-or-mitm}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`、`skip_validating_cert` 与 `skip_src_ip` 写在裸行或 `[mitm]` 段内都会被读取。

### `[mitm]` 段内 {#in-mitm-section}

`hostname-disabled`、`h2`、`skip-server-cert-verify` 与 `client-source-address` 只有放进 `[mitm]` 段才生效；`hostname`、`skip_validating_cert`、`skip_src_ip` 放在该段中也同样有效。

### 省略的键 {#omitted-key}

片段里没有出现的键不会修改对应配置项。

## `hostname` {#hostname}

```text
hostname = *.example.com, api.example.org, -ads.example.com
hostname = api.example.org:8443
```

### 主机列表 {#hostname-list}

值是以逗号分隔的主机条目列表，条目写法与配置的 [`hostname`](../../hostname.md#hostname) 一致。主机名比较不区分大小写，末尾的点会被去掉；单个格式错误的条目会被报告并跳过，其余条目仍会生效。

### `*`、`?` 通配 {#hostname-wildcard}

```text
hostname = *.example.com
hostname = api?.example.org
```

条目中的 `*` 匹配零个或多个字符，`?` 匹配一个字符；通配可以跨过点号，因此 `*.example.com` 能匹配多级子域名。

### `-` 前缀 {#hostname-exclude}

```text
hostname = *.example.com, -ads.example.com
```

条目前加 `-` 表示排除，命中的主机不会解密。列表按顺序取首个匹配条目；覆盖更宽的条目位于排除项之前时会先命中。

### `api.example.org:8443` {#hostname-port}

```text
hostname = api.example.org:8443
```

条目带 `:端口` 时只对该端口生效，例如只解密 `api.example.org` 的 8443 端口。不带端口的普通条目通常覆盖 443 与 80，若从流量中读到了服务器名则会放宽到任意端口；不带端口的排除条目则覆盖所有端口。

### 默认 {#hostname-default}

默认值为空，本片段不增加任何要解密的主机。

### `mitm.hostname` {#hostname-target}

条目并入 `mitm.hostname`，与配置自身的条目一起决定哪些 HTTPS 主机会被解密。

### 合并位置标记 {#hostname-marks}

`hostname` 行的值首可带 `%INSERT%` 或 `%APPEND%` 标记，标记决定条目在合并后的 `hostname` 列表中的位置，见下面两节。

### 多行累积 {#hostname-accumulate}

多个 `hostname` 行的条目按行序累积，不会相互覆盖。

### 免校验范围 {#hostname-verify-range}

启用 `skip_validating_cert` 或 `skip-server-cert-verify` 时，本键中的非排除条目（全 `*` 条目除外）同时构成上游证书免校验的主机范围。

### `%INSERT%` {#insert}

```text
hostname = %INSERT% *.example.com
```

带 `%INSERT%` 的条目排在配置自身 `hostname` 之后、所有模块的追加条目之前；多个插入行按模块和行序排列。

### `%APPEND%` {#append}

```text
hostname = %APPEND% *.example.com
```

带 `%APPEND%` 以及不带标记的条目都位于配置 `hostname` 和全部 `%INSERT%` 行之后，按模块与行序追加。

## `skip_validating_cert` {#skip-validating-cert}

```text
skip_validating_cert = true
```

### `true` {#skip-validating-cert-true}

只有写成 `true`（不区分大小写）才启用免校验；其他取值不会启用。

### 默认 {#skip-validating-cert-default}

默认不启用，上游服务器证书按配置原有设置校验。

### 免校验主机 {#skip-validating-cert-hosts}

写 `true` 时，本片段 `hostname` 中排除条目与全 `*` 条目之外的主机条目会进入 `mitm.skip-server-cert-verify-hostname`，这些主机的上游服务器证书不再校验。

### 全 `*` 条目 {#skip-validating-cert-star}

全 `*` 条目本身不产生免校验主机；与之并列的其他具名条目仍各自按上面的规则生效。

### 与 `skip-server-cert-verify` 同一开关 {#skip-validating-cert-switch}

它与 `skip-server-cert-verify` 是同一个开关：任一键写 `true` 都会按本片段的 `hostname` 授权免校验，另一键写其他值不会抵消。

## `skip_src_ip` {#skip-src-ip}

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

### IP 列表 {#skip-src-ip-list}

值是逗号分隔的来源地址或 CIDR 列表，空条目不计入。

### 默认 {#skip-src-ip-default}

默认值为空，不按来源排除任何客户端。

### `mitm.client-source-address` {#skip-src-ip-target}

列出的每个地址会以 `-` 排除条目的形式落入 `mitm.client-source-address`，并与 `client-source-address` 写的条目按行序合并。

### 所列来源 {#skip-src-ip-sources}

来源为所列地址的客户端不解密；其他来源如何判定与 `client-source-address` 一致。

## `hostname-disabled` {#hostname-disabled}

```text
[mitm]
hostname-disabled = ads.example.com
```

### 主机列表 {#hostname-disabled-list}

条目写法与 `hostname` 相同，包括通配符、`-` 前缀与端口。

### 默认 {#hostname-disabled-default}

默认值为空，不停用任何主机条目。

### `mitm.hostname-disabled` {#hostname-disabled-target}

条目进入 `mitm.hostname-disabled`，接在配置对应列表之后；值首的 `%INSERT%`、`%APPEND%` 标记不会改变位置。

### 完全相同的条目 {#hostname-disabled-identical}

```text
hostname = ads.example.com
hostname-disabled = ads.example.com
```

合并后的 `hostname` 列表中，与本键条目完全相同的条目不再生效；“完全相同”包括 `-` 排除标记与端口。

### 仅被覆盖的条目 {#hostname-disabled-covered}

只被本键条目覆盖、写法不同的 `hostname` 条目仍然生效；只有写法完全相同的条目才会被移除。

### 多行累积 {#hostname-disabled-accumulate}

写多行本键时，各行列出的条目按先后顺序接续累积。

## `h2` {#h2}

```text
[mitm]
h2 = true
```

### `true` {#h2-true}

只有 `true`（不区分大小写）会开启该开关，其他取值不生效。

### 默认 {#h2-default}

不写该键时本片段不开启 HTTP/2，`mitm.h2` 保持配置原有设置。

### `mitm.h2` {#h2-target}

写 `true` 时开启 `mitm.h2`，MITM 会对客户端提供 HTTP/2；发往上游的连接不受此开关影响，默认同时提供 HTTP/1.1 与 HTTP/2。

### 不关闭配置的 `h2` {#h2-no-off}

本键只能开启开关：配置里已经开启的 `h2` 不会因片段省略该键或写其他值而被关闭。

## `skip-server-cert-verify` {#skip-server-cert-verify}

```text
[mitm]
skip-server-cert-verify = true
```

### `true` {#skip-server-cert-verify-true}

只有 `true`（不区分大小写）生效，其他取值不会启用。

### 默认 {#skip-server-cert-verify-default}

默认不启用，按配置原有设置校验上游服务器证书。

### 免校验主机 {#skip-server-cert-verify-hosts}

写 `true` 时，本片段 `hostname` 中排除条目与全 `*` 条目以外的条目所命中的主机会进入 `mitm.skip-server-cert-verify-hostname`，对这些主机的上游证书不校验。

### 与 `skip_validating_cert` 同一开关 {#skip-server-cert-verify-switch}

它与 `skip_validating_cert` 同效并共用同一个开关：两键里任一为 `true` 就生效，另一键写其他值不会抵消。

## `client-source-address` {#client-source-address}

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

### 来源列表 {#client-source-address-list}

值是逗号分隔的来源地址或 CIDR 列表，条目前加 `-` 表示排除；值首的 `%INSERT%`、`%APPEND%` 标记会被去掉。

### 默认 {#client-source-address-default}

默认值为空，全部来源的客户端都可解密。

### `mitm.client-source-address` {#client-source-address-target}

条目进入 `mitm.client-source-address`，接在配置对应列表之后，值首的 `%INSERT%`、`%APPEND%` 标记不改变位置。

### 空值行 {#client-source-address-empty}

值为空的 `client-source-address` 行不增加任何条目。

### 非空列表 {#client-source-address-nonempty}

合并后的列表里只要写有不带 `-` 的普通条目，就只为被这些条目覆盖且未被 `-` 条目排除的来源解密；若没有普通条目，除 `-` 条目命中的来源外都可解密。

### 与 `skip_src_ip` 合并 {#client-source-address-merge}

`skip_src_ip` 列出的地址会作为 `-` 条目加入同一个 `mitm.client-source-address` 列表，与这里写的条目按片段中的行序一起生效；`-` 排除始终优先。
