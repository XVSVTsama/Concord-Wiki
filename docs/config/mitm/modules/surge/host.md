# <span class="concord-new-title">本地 DNS 映射</span> <span class="concord-new-badge">✦ Concord 新增</span> {#host}

每行形式为 `域名 = 目标`，域名可带 `*` 通配。

省略本段时，配置的 `hosts` 与 `dns.nameserver-policy` 保持不变。

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

### <span class="concord-new-title">落点</span>

- IP、别名与 `script:` 目标：配置 `hosts`
- `server:` 目标：配置 `dns.nameserver-policy`

### <span class="concord-new-title">同一落点内同域名多行</span>

同一落点内同域名多行时，最终条目为后行条目。

### <span class="concord-new-title">与配置同域名</span>

与配置同域名时，最终条目为模块条目。

### <span class="concord-new-title">两个落点</span>

两个落点各有自己的同域名条目，互不覆盖。

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
```

目标为一个或多个 IP，逗号分隔。

按书写顺序成为配置 `hosts` 中该域名的条目值。

### <span class="concord-new-title">通配域名</span>

```text
[Host]
*.cdn.example.com = 1.2.3.4
```

域名可带 `*` 通配，如 `*.cdn.example.com`。

### <span class="concord-new-title">同域名后行</span>

同域名后行再写 IP 或别名目标时，最终条目为后行目标。

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
[Host]
api.example.com = alias.example.com, 1.2.3.4
```

目标为别名域名，可与 IP 在同一行混合，逗号分隔。

混合时按书写顺序成为配置 `hosts` 中该域名的条目值。

### <span class="concord-new-title">落点与同域名多行</span>

别名与 IP 目标同属 `hosts` 落点。

同域名多行时最终条目为后行条目。

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
[Host]
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

目标以 `server:` 开头，其后为单个 DNS 服务器。

写法同 [`[General]`](general.md#dns-server) 的服务器项，含 IP、`system` 与各方案 URL。

### <span class="concord-new-title">落点</span>

条目落入配置 `dns.nameserver-policy`，该域名对应这一个服务器。

### <span class="concord-new-title">同域名多行</span>

同域名多行 `server:` 时，最终条目为后行服务器。

同域名的 IP、别名或 `script:` 行在 `hosts` 中另有条目，不与本条目互相覆盖。

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

目标以 `script:` 开头，其后为 [`dns` 脚本](script.md#dns) 的名称。

### <span class="concord-new-title">落点</span>

条目落入配置 `hosts`，该域名由同名 `dns` 脚本回答解析结果。

### <span class="concord-new-title">脚本的声明处</span>

脚本可在本模块的 `[Script]` 段中声明。

脚本也可为配置自身声明的 `dns` 脚本。

### <span class="concord-new-title">同域名多行</span>

同域名多行时，最终条目为后行目标。

与 IP、别名目标同属 `hosts` 落点。
