# <span class="concord-new-title">本地 DNS 映射</span> {#host}

`[Host]` 类似 `/etc/hosts`，支持固定 IP、别名、通配符、指定 DNS 服务器和 DNS 脚本。条目从上到下匹配，第一条命中生效。

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
*.dev.example.com = 10.0.0.10
www.example.com = origin.example.com
private.example.com = server:1.1.1.1
dynamic.example.com = script:resolve
```

## IP 映射
#ip

值可以是一个或多个 IPv4/IPv6 地址，多个地址用逗号分隔。

## 通配符
#wildcard

`*` 匹配任意长度字符串，`?` 匹配单个字符。匹配针对完整主机名，例如 `*.example.com` 不匹配 `example.com`，而 `*example.com` 可以匹配两者。

## 别名
#alias

值为另一个主机名时按别名解析；目标名不会再次匹配 `[Host]`。可附加 `server:` 指定解析服务器：

```text
api.example.com = origin.example.com, server:https://dns.example/dns-query
```

## 指定 DNS 服务器
#server

`server:` 后可写 IP、`IP:端口`、加密 DNS URL、`system` 或 `syslib`。

```text
example.com = server:8.8.8.8
local-device = server:system
```

## DNS 脚本
#script

`script:<name>` 引用 `[Script]` 中 `type=dns` 的脚本：

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=resolve.js
```

脚本名称必须对应已声明的 DNS 脚本。