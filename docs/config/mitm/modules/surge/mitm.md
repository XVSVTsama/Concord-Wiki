# HTTPS 解密 {#mitm}

`[MITM]` 用来指定哪些主机需要做 HTTPS 解密；只有纳入范围的主机，才会被 URL、头部与正文重写以及 HTTP 脚本以明文形式检查。启用前要先让客户端信任 Surge 签发的 CA 证书。

```text
[MITM]
hostname = -*.apple.com, -*.icloud.com, *
h2 = true
skip-server-cert-verify = true
```

## `hostname` {#hostname}

`hostname` 列出需要解密的主机范围，未带端口时默认按 443 处理。写法支持 `*`、`?` 通配符，以及用 `-` 开头的排除条目；条目按出现顺序匹配；范围较宽的规则放在排除项之前时会先命中。非默认端口写成 `example.com:8443`，`:0` 表示覆盖所有端口。模块与配置 `mitm.hostname` 的合并方式是：配置自己的条目优先排在最前，随后是所有模块中带 `%INSERT%` 的行（按模块顺序和行序），最后再追加其余条目，无标记和 `%APPEND%` 都归入这一批。

```text
hostname = -*.apple.com, -*.icloud.com, *
hostname = api.example.com:8443
```

## `hostname-disabled` {#hostname-disabled}

在合并完成的 `hostname` 列表里，按原样一致的文本删除条目，连 `-` 标记和端口一起比较；想临时停用某个主机时可用这一项。

## `skip-server-cert-verify` {#skip-server-cert-verify}

把它设为 `true` 后，本模块 `hostname` 里没有被排除、也不是纯 `*` 的主机会写入 `mitm.skip-server-cert-verify-hostname`，只有连接这些上游时才不做证书校验；配置本身的 `mitm.skip-server-cert-verify` 不会被改动。若 `hostname` 中出现纯 `*`，会记录 `SkipVerifyAll` 警告，`*` 本身并不代表跳过校验，其余列出具体主机的条目仍然按前述方式写入；这一开关不会演变成跳过所有服务器。无论是否跳过上游校验，客户端拿到的仍是宿主 CA 签发的证书。

## `h2` {#h2}

设为 `true` 时，解密后的连接将使用 HTTP/2。

## `client-source-address` {#client-source-address}

只有当客户端来源地址落在所列范围内时才启用 MITM。条目可写单个 IP 或 CIDR 网段，也可以用 `-` 前缀排除特定来源。完全省略这一项时，所有客户端都启用解密。

```text
client-source-address = -192.168.1.2, 0.0.0.0/0
```

模块无法借助 `ca-p12`、`ca-passphrase`、`ca-keystore-name` 提供自己的 CA 证书；这些键会被忽略，并在模块视图里标为宿主管理的证书配置。启用证书固定（certificate pinning）的应用也可能不信任 MITM 证书。