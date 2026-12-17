# <span class="concord-new-title">Hosts</span> <span class="concord-new-badge">✦ Concord 引入</span> {#hosts-page}

`hosts` 是与 `dns` 并列的顶层键，域名（可带 `*` 通配，也支持 `+.example.com` 后缀匹配）到解析目标的映射，省略时配置的 `hosts` 不变：

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

## <span class="concord-new-field">hosts</span> {#hosts}

值写 IP、别名域名、`lan` 或其列表，列表顺序即目标顺序，落到配置的 `hosts`；`lan` 表示使用局域网地址。

### <span class="concord-new-title">`server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

该域名的 `nameserver-policy`，服务器写法同 `dns`；`server:` 只写在单个值中，不与目标列表混写。

### <span class="concord-new-title">`script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

由已声明的 `dns` 脚本解析，`script:` 后是脚本名；同样只写在单个值中。脚本名未声明时，该条目会被拒绝并从最终 Hosts 配置移除。
