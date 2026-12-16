# 代理端口

顶层端口字段默认均为 `0`，表示不打开对应入站；填写端口号后打开。

```{.yaml linenums="1"}
port: 7890 # HTTP 代理端口，HTTPS 经 CONNECT 隧道
socks-port: 7891 # SOCKS4/4a/5 代理端口
mixed-port: 7892 # 混合端口，HTTP 转发、HTTPS 的 CONNECT 隧道与 SOCKS5
redir-port: 7893 # Redirect 透明代理端口，TCP 按 Redirect 处理，同端口 UDP 按 TProxy 处理
tproxy-port: 7894 # TProxy 透明代理端口，代理 TCP 与 UDP
```

!!! note
    Redirect 适用于 Linux、Android 和 macOS；TProxy 适用于 Linux 和 Android。

顶层 `redir-port` 同端口 UDP 按 TProxy 处理，入站名为 `DEFAULT-TPROXY`；`listeners` 的 `redir` 只处理 TCP。

## 监听地址与访问控制

## allow-lan

`allow-lan` 默认 `false`，端口只监听 `127.0.0.1`。
设为 `true` 后按 `bind-address` 监听。

`bind-address` 默认 `"*"`（所有地址），也可填写具体 IP 或 `localhost`。

```{.yaml linenums="1"}
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []
```

`lan-allowed-ips` 默认 `0.0.0.0/0` 和 `::/0`，`lan-disallowed-ips` 默认空。
两者均为 CIDR 列表，作用于顶层 `port`、`socks-port`、`mixed-port` 以及未填写 `users` 的 HTTP、SOCKS、Mixed Listener，与 `allow-lan` 无关。填写 `users`（含 `users: []`）的 Listener 不受两名单限制；`skip-auth-prefixes` 同样只作用于前者。

`allow-lan` 只作用于顶层端口；[Listeners](./listeners/index.md) 的监听地址由各自的 `listen` 决定。

## authentication {#authentication}

`authentication` 是顶层端口的全局用户验证，为 `用户名:密码` 列表，默认空（不验证）。
`skip-auth-prefixes` 是免验证的来源 CIDR 列表。

```{.yaml linenums="1"}
authentication:
  - user1:password1
  - user2:password2
skip-auth-prefixes:
  - 127.0.0.1/8
```

HTTP、SOCKS、Mixed Listener 未填写 `users` 时遵循全局验证。
填写后以该 Listener 为准，`users: []` 表示不验证；同时绕过 LAN 名单与 `skip-auth-prefixes`。

更多说明参阅[全局配置](../general.md)。
