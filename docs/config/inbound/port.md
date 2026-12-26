# 代理端口

五个顶层端口字段的默认值都是 `0`，填 `0` 即不启动对应入站。

```{.yaml linenums="1"}
port: 7890 # HTTP 代理端口，HTTPS 经 CONNECT 隧道
socks-port: 7891 # SOCKS4/4a/5 代理端口
mixed-port: 7892 # 混合端口，HTTP 转发、HTTPS 的 CONNECT 隧道与 SOCKS5
redir-port: 7893 # Redirect 透明代理端口，TCP 按 Redirect 处理，同端口 UDP 按 TProxy 处理
tproxy-port: 7894 # TProxy 透明代理端口，代理 TCP 与 UDP
```

!!! note
    Redirect 入站支持 Linux、Android 和 macOS；TProxy 入站支持 Linux 和 Android。

顶层的 `redir-port` 会在同一个端口上兼管 UDP，并按 TProxy 方式处理，这部分流量的入站名是 `DEFAULT-TPROXY`；而 `listeners` 里声明的 `redir` 类型仅处理 TCP。

## 监听地址与访问控制

## allow-lan

`allow-lan` 默认为 `false`，此时顶层端口只绑定在 `127.0.0.1` 上。
把它设为 `true` 后，监听地址改由 `bind-address` 指定。

`bind-address` 缺省为 "*"（所有地址），也可以写某个具体 IP 或 `localhost`。

```{.yaml linenums="1"}
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []
```

`lan-allowed-ips` 默认包含 `0.0.0.0/0` 与 `::/0`，`lan-disallowed-ips` 默认为空。
两份名单都是 CIDR 列表，规则会套用到顶层 `port`、`socks-port`、`mixed-port`，以及没有写 `users` 的 HTTP、SOCKS、Mixed Listener；是否设置 `allow-lan` 并不影响它们。
写了自己 `users` 列表的 Listener（包括 `users: []`）不再受这两份名单约束，`skip-auth-prefixes` 也仅对没有自带 `users` 的那类入口有效。

`allow-lan` 只影响顶层端口；[Listeners](./listeners/index.md) 绑定到哪里，取决于各自的 `listen`。

## authentication {#authentication}

`authentication` 是顶层端口共用的全局账号表，条目写作 `用户名:密码`，默认是空列表，即不做验证。
`skip-auth-prefixes` 列出免验证的来源 CIDR 网段。

```{.yaml linenums="1"}
authentication:
  - user1:password1
  - user2:password2
skip-auth-prefixes:
  - 127.0.0.1/8
```

HTTP、SOCKS、Mixed Listener 如果没写 `users`，就沿用这里的全局验证。
写成列表后，认证完全以该 Listener 为准，`users: []` 表示不校验；这样的 Listener 同时不受 LAN 名单与 `skip-auth-prefixes` 限制。

其余全局配置说明见[全局配置](../general.md)。
