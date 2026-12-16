# 代理端口

顶层端口字段默认均为 `0`，表示不打开对应入站；填写端口号后打开。

```{.yaml linenums="1"}
port: 7890 # HTTP(S) 代理端口
socks-port: 7891 # SOCKS4/4a/5 代理端口
mixed-port: 7892 # 混合端口，同时支持 HTTP(S) 和 SOCKS5
redir-port: 7893 # Redirect 透明代理端口，仅代理 TCP
tproxy-port: 7894 # TProxy 透明代理端口，代理 TCP 与 UDP
```

!!! note
    Redirect 适用于 Linux、Android 和 macOS；TProxy 适用于 Linux 和 Android。透明代理需要配合系统防火墙或路由规则将流量导入对应端口。

## 监听地址与访问控制

`allow-lan` 默认为 `false`，此时上述端口只监听 `127.0.0.1`。设为 `true` 后按 `bind-address` 监听，`bind-address` 默认为 `"*"`，即所有地址；也可填写具体 IP 或 `localhost`。

```{.yaml linenums="1"}
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []
```

`lan-allowed-ips` 默认为 `0.0.0.0/0` 和 `::/0`，`lan-disallowed-ips` 默认为空。两者均为 CIDR 列表，在 `allow-lan` 为 `true` 时限定可连接的来源地址。

`allow-lan` 只作用于顶层端口；[Listeners](./listeners/index.md) 的监听地址由各自的 `listen` 决定。

## 用户验证 {#authentication}

`authentication` 为顶层端口的全局用户验证，格式为 `用户名:密码` 的列表，默认为空，即不验证。`skip-auth-prefixes` 为免验证的来源 CIDR 列表。

```{.yaml linenums="1"}
authentication:
  - user1:password1
  - user2:password2
skip-auth-prefixes:
  - 127.0.0.1/8
```

HTTP、SOCKS、Mixed 类型的 Listener 未填写 `users` 时同样遵循这里的全局验证；填写 `users` 后以该 Listener 的设置为准，填写 `users: []` 表示该入站不验证。

更多说明参阅[全局配置](../general.md)。
