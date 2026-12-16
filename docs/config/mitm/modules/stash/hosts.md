# <span class="concord-new-title">Hosts</span> <span class="concord-new-badge">✦ Concord 新增</span> {#hosts-page}

## <span class="concord-new-title">`hosts`</span> {#hosts-key}

```yaml
hosts:
  api.example.com: 203.0.113.10
```

`hosts` 是与 `dns` 并列的顶层键，见 [`hosts`](#hosts)。

## <span class="concord-new-field">hosts</span> {#hosts}

`hosts` 是域名到解析目标的映射，值写单个目标或目标列表：

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

类型：映射，键为域名（可带 `*` 等通配写法），值为目标或目标列表。省略时：配置的 `hosts` 不变。

### <span class="concord-new-title">`api.example.com: 203.0.113.10`</span> {#hosts-ip}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

该域名解析到这些目标，落到配置的 `hosts`。

#### <span class="concord-new-title">IP、别名域名与列表</span> {#hosts-target-forms}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

值可写 IP、别名域名或其列表。列表顺序即目标顺序。

### <span class="concord-new-title">`internal.example.com: server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

该域名的 `nameserver-policy`，服务器写法同 `dns`。

### <span class="concord-new-title">`internal.example.com: script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

由该 `dns` 脚本解析；`script:` 后是脚本名。

### <span class="concord-new-title">列表顺序</span> {#hosts-list-order}

```yaml
hosts:
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

值写列表时，列表顺序即目标顺序。

### <span class="concord-new-title">`server:` / `script:` 前缀</span> {#hosts-prefix-forms}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

`server:` 与 `script:` 是值的前缀写法，写在单个值中，不与目标列表混写。
