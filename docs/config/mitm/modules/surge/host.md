# <span class="concord-new-title">本地 DNS 映射</span> <span class="concord-new-badge">✦ Concord 引入</span> {#host}

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

IP、别名与 `script:` 目标落入配置 `hosts`，`server:` 目标落入配置 `dns.nameserver-policy`，两个落点各有自己的同域名条目、互不覆盖；域名键按字面值且区分大小写匹配。同一落点内同键多行时最终条目为后行条目，与配置同键时最终条目为模块条目，省略本段时两个列表保持不变。

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
api.example.com = 1.2.3.4, 5.6.7.8
*.cdn.example.com = 1.2.3.4
```

目标为一个或多个 IP，按书写顺序成为配置 `hosts` 中该域名的条目值。

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
api.example.com = alias.example.com, 1.2.3.4
```

目标为别名域名，可与 IP 在同一行混合，混合时按书写顺序成为配置 `hosts` 中该域名的条目值。

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

目标为单个 DNS 服务器（写法同 [`[General]`](general.md#dns-server) 的服务器项，含 IP、`system` 与各方案 URL），条目落入配置 `dns.nameserver-policy`，该域名对应这一个服务器。

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

目标为 [`dns` 脚本](script.md#dns) 的名称，条目落入配置 `hosts`、该域名由同名 `dns` 脚本回答解析结果；脚本可在本模块的 `[Script]` 段中声明，也可为配置自身声明的 `dns` 脚本。目标脚本未声明时，该目标被省略并记录警告；该行被拒绝，不写入最终 `hosts`。
