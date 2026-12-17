# <span class="concord-new-title">HTTPS 解密</span> {#mitm}

`[MITM]` 为指定主机启用 HTTPS 解密，使 URL、头部、正文重写和 HTTP 脚本可以处理 HTTPS。使用前必须让客户端信任 Surge 的 CA 证书。

```text
[MITM]
hostname = -*.apple.com, -*.icloud.com, *
h2 = true
skip-server-cert-verify = true
```

## `hostname`
#hostname

主机列表决定解密范围，默认端口为 443。支持 `*`、`?` 和 `-` 排除项；条目按顺序匹配，因此排除项应放在宽泛规则前。指定其他端口时写 `example.com:8443`；使用 `:0` 匹配所有端口。

```text
hostname = -*.apple.com, -*.icloud.com, *
hostname = api.example.com:8443
```

## `hostname-disabled`
#hostname-disabled

从有效的 `hostname` 列表中移除条目，适合临时停用某个主机。

## `skip-server-cert-verify`
#skip-server-cert-verify

设为 `true` 时跳过上游服务器证书校验。它只放宽 Surge 与真实服务器之间的校验，客户端仍会收到 Surge 签发的证书。

## `h2`
#h2

设为 `true` 后，MITM 连接使用 HTTP/2。

## `client-source-address`
#client-source-address

限制只有指定来源地址的客户端启用 MITM；支持单个 IP、CIDR 和 `-` 排除项。未设置时对所有客户端启用。

```text
client-source-address = -192.168.1.2, 0.0.0.0/0
```

CA 证书可通过 `ca-p12` 与 `ca-passphrase` 提供，也可以使用 `ca-keystore-name` 引用 Keystore 中的 p12 项。证书固定（certificate pinning）的应用可能拒绝 MITM 证书。