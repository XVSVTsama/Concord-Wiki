# Hosts {#hosts-page}

`hosts` 是覆写顶层的域名映射，可把域名指向 IP 地址、另一个域名，或交给指定的 DNS 服务器/脚本处理。键支持通配写法：`*` 只占一个域名标签，`*.example.com` 仅匹配一级子域；`+.example.com` 既匹配 `example.com` 本身，也匹配任意深度的子域。查找时精确域名优先于通配条目：

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

## hosts {#hosts}

值可以写单个 IP、作为别名的另一个域名、`lan`，或只由 IP 组成的列表；别名和 `lan` 只能作为单值出现，不能与其它地址混在列表中。`lan` 表示使用本机的局域网地址。如果一个域名对应多个 IP，建立连接时会从这些地址中随机选择一个；别名域名则会在解析时展开为实际地址。

### `server:1.1.1.1` {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

该值会为这个域名设置 `nameserver-policy`，服务器写法与 `dns` 段相同；`server:` 只能作为整个值使用，不能与目标地址列表混写。

### `script:clean` {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

它把域名交给已声明的 `dns` 脚本处理，`script:` 后写脚本名；同样只能作为单值使用。脚本名没有在任何已声明的 DNS 脚本中出现时，这条映射会被移除，不进入最终 Hosts 配置。
