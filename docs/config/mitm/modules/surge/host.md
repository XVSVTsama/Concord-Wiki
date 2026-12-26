# 本地 DNS 映射 {#host}

`[Host]` 段用于把域名指向 IP、别名、指定 DNS 服务器或 DNS 脚本。IP、别名和 `script:` 三种目标会合并进配置的 `hosts`；以 `server:` 开头的目标则独立写入 `dns.nameserver-policy`，两类结果分表保存，不会互相覆盖。查询时精确域名排在通配域名之前；同一个域名被重复声明时，后写的行替换先前的行，且模块提供的条目优先于配置自身的条目，而不是按模块内各行的顺序逐条尝试。

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
*.dev.example.com = 10.0.0.10
www.example.com = origin.example.com
private.example.com = server:1.1.1.1
dynamic.example.com = script:resolve
```

## IP 映射 {#ip}

目标可写一个或几个 IPv4/IPv6 地址，多个地址之间用逗号分隔。列表里不能混入域名别名；`lan` 是特殊的单值目标，表示本机所在的局域网地址。

## 通配符 {#wildcard}

域名条目可使用 `*.example.com` 和 `+.example.com` 两种通配。前者只覆盖再下一层子域，不包含 `example.com` 本身；后者既覆盖 `example.com` 本身，也覆盖任意深度的子域。`*` 或 `+` 需要独占一个标签，不能嵌在其他字符中；`?` 不受支持，`*example.com` 属于非法写法。

## 别名 {#alias}

如果值本身是另一个主机名，就作为别名处理：该名字还会继续在当前 `hosts` 表中查找，直到解析出地址。若别名链形成环，加载配置时会直接报错。别名必须独占整个值，不能和 IP 地址或 `server:` 写在同一行。

## 指定 DNS 服务器 {#server}

当值以 `server:` 开头时，冒号后面跟一个 DNS 服务器，其语法与 `[General]` 的 `dns-server` 相同，可用 IP、`IP:端口`、`system`/`syslib`、加密 DNS URL 等写法。这条记录会进入配置的 `dns.nameserver-policy`，不会进入 `hosts`。`server:` 同样只能作为唯一值，不能再与其他目标拼接。

```text
example.com = server:8.8.8.8
local-device = server:system
```

## DNS 脚本 {#script}

`script:<name>` 指向一个已声明的 `dns` 类型脚本；脚本既可写在本模块的 `[Script]` 段，也可来自配置本身。此条目写入配置 `hosts`，查询时由同名脚本给出答案。若找不到对应的脚本声明，该条目会被剔除，同时留下一条警告记录。

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=resolve.js
```
