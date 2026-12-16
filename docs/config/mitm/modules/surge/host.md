# <span class="concord-new-title">`[Host]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#host}

每行形式为 `域名 = 目标`，域名可带 `*` 通配。

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

目标写法：

| 目标写法 | 说明 |
|---|---|
| `1.2.3.4`、`1.2.3.4, 5.6.7.8` | IP，可多个，逗号分隔 |
| `alias.example.com` | 别名域名，可与 IP 混合 |
| `server:<DNS 服务器>` | 该域名的 `nameserver-policy`，服务器写法同 `[General]` |
| `script:<脚本名>` | 由该 `dns` 脚本解析 |

同域名最终条目为后行条目；与配置同域名时，最终条目为模块条目。
