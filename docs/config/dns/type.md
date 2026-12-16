# 支持的类型

`nameserver`、`fallback`、`default-nameserver`、`proxy-server-nameserver`、`direct-nameserver` 及各 policy 的值均可使用以下写法，地址后可用 `#` 附加参数，见[附加参数](./index.md#additional-params)。

## UDP

裸 IP、裸域名或 `udp://` 均为 UDP 查询，默认端口 53。裸域名可带端口，IPv6 地址带端口时须用 `[]` 包裹。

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

默认端口 53。

```{.yaml linenums="1"}
- tcp://8.8.8.8
- tcp://8.8.8.8:5353
```

## DNS over TLS

默认端口 853。

```{.yaml linenums="1"}
- tls://1.1.1.1
- tls://dns.example.com:853
```

## DNS over HTTPS

默认端口 443，路径按 URL 书写，不写路径时请求 `/`。
地址中带用户名密码（如 `https://user:pass@host/dns-query`）时，用户名密码不会被发送。

```{.yaml linenums="1"}
- https://doh.pub/dns-query
```

## DNS over HTTP

明文 HTTP，默认端口 80，路径按 URL 书写，不写路径时请求 `/`。

```{.yaml linenums="1"}
- http://dns.example.com/dns-query
```

## DNS over QUIC

默认端口 853。

```{.yaml linenums="1"}
- quic://dns.adguard.com:784
```

## system

使用系统 DNS 解析。

```{.yaml linenums="1"}
- system://
- system
```

## dhcp

按系统 DNS 解析，`dhcp://` 后的接口名不绑定接口。

```{.yaml linenums="1"}
- dhcp://system
- dhcp://en0
```

## rcode

直接返回指定的响应码，不发出查询。同一列表中只要有 `rcode://`，即直接返回该响应码，不再等待其他服务器。

```{.yaml linenums="1"}
- rcode://success            # 无错误
- rcode://format_error       # 格式错误
- rcode://server_failure     # 服务器失败
- rcode://name_error         # 域名不存在
- rcode://not_implemented    # 未实现
- rcode://refused            # 查询被拒绝
```

## tailscale / easytier

```{.yaml linenums="1"}
- ts://tailscale
- et://easytier
```

本内核不支持经 Tailscale/EasyTier 节点查询 DNS，`ts://`、`tailscale://`、`et://`、`easytier://` 条目会被跳过并给出警告。列表中只有这类条目时，查询直接返回 REFUSED；`nameserver` 只有这类条目时，`fallback` 也会被丢弃。
