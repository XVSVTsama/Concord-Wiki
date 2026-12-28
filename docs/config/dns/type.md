# DNS 类型

`nameserver`、`fallback`、`default-nameserver`、`proxy-server-nameserver`、`direct-nameserver` 以及各策略（policy）的值都可以使用下面的写法；服务器地址后可用 `#` 附加参数，见[附加参数](./index.md#additional-params)。`default-nameserver` 是例外：每一项的主机部分必须是纯 IP，或使用 `system`/`system://`。

## UDP

裸 IP、裸域名或 `udp://` 前缀都表示 UDP 查询，默认端口 53。裸域名可以带端口；IPv6 地址要带端口时需要用方括号包裹。

```{.yaml linenums="1"}
- 223.5.5.5
- dns.example.com
- udp://223.5.5.5
- udp://223.5.5.5:5353
- 2001:4860:4860::8888
- dns.example.com:5353
- udp://[2001:4860:4860::8888]:5353
```

## TCP

使用 TCP 查询，默认端口 53。

```{.yaml linenums="1"}
- tcp://8.8.8.8
- tcp://8.8.8.8:5353
```

## DNS over TLS

使用 `tls://` 进行 DNS over TLS 查询，默认端口 853。

```{.yaml linenums="1"}
- tls://1.1.1.1
- tls://dns.example.com:853
```

## DNS over HTTPS

使用 HTTPS 查询，默认端口 443。路径按 URL 书写，不写路径时请求 `/`。

```{.yaml linenums="1"}
- https://doh.pub/dns-query
```

## DNS over HTTP

使用明文 HTTP 查询，默认端口 80。路径按 URL 书写，不写路径时请求 `/`。

```{.yaml linenums="1"}
- http://dns.example.com/dns-query
```

## DNS over QUIC

使用 `quic://` 进行 DNS over QUIC 查询，未指定端口时连接 853。

```{.yaml linenums="1"}
- quic://dns.adguard.com:784
```

## system

交给操作系统当前的 DNS 设置解析。

在 Linux 上，当 systemd-resolved 的 stub 把查询转发到本核 TUN 时，`system://` 会改用 systemd-resolved 在 `/run/systemd/resolve/resolv.conf` 中列出的上游，并排除 TUN 自己的地址；这条路径不遵循 systemd-resolved 的 per-link 路由域和 DNS over TLS 设置，上游列表会在下次网络变化时或最多 5 分钟内更新。当系统 DNS 只剩 TUN 自己的服务器时，回退使用 `default-nameserver`。

在 macOS 上，`system://` 同样排除已发布给 TUN 的 DNS 地址；系统 DNS 只剩 TUN 自己的服务器时，同样回退使用 `default-nameserver`。

```{.yaml linenums="1"}
- system://
- system
```

## dhcp

按系统 DNS 解析；`dhcp://` 后的接口名不会被绑定。启用 DNS 时，加载配置会给出相应提示。

```{.yaml linenums="1"}
- dhcp://system
- dhcp://en0
```

## rcode

不向上游发出查询，直接返回指定的响应码。同一服务器列表中只要出现一项 `rcode://`，就会直接采用该响应码，不再等待其他服务器。

```{.yaml linenums="1"}
- rcode://success            # 无错误
- rcode://format_error       # 格式错误
- rcode://server_failure     # 服务器失败
- rcode://name_error         # 域名不存在
- rcode://not_implemented    # 未实现
- rcode://refused            # 查询被拒绝
```
