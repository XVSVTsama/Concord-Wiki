# 流量隧道

`tunnels` 用于把本地监听端口上的 TCP 或 UDP 流量转发到固定目标，也可以指定经过某个出站发送。

每一项声明一个本地监听地址及其对应的转发目标。

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,114.114.114.114:53,proxy
- network: [tcp, udp]
  address: 127.0.0.1:7777
  target: example.com:443
  proxy: proxy
```


## 单行

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,8.8.8.8:53,proxy
```


```{.yaml linenums="1"}
tunnels:
- tcp,127.0.0.1:6553,8.8.8.8:53
```

## 多行

```{.yaml linenums="1"}
tunnels:
- network: [tcp, udp]
  address: 127.0.0.1:6553
  target: 8.8.8.8:53
  proxy: proxy
```

### network

声明需要监听的传输层协议。

可取 `tcp` 或 `udp`，也可以两者同时启用；单行写法使用 `tcp/udp`，多行写法使用列表。


### address

本地监听地址，使用 `主机:端口` 的形式。

主机部分可以是 IP 字面量或 `localhost`，也可以省略；省略主机时例如 `:6553`，表示监听所有 IPv4 地址。IPv6 地址需要放在方括号中。

### target

转发目标地址，格式为 `主机:端口`。

主机可以是域名或 IP，端口为必填项。

### proxy

可选字段，填写 `proxies` 或 `proxy-groups` 中已有出站的名称，使流量经由该出站发送；引用不存在的名称会在加载时报错。

不填写时，出站由当前运行模式与路由规则决定。

以上面的示例来说，访问本地 `127.0.0.1:6553` 的连接会经 `proxy` 转发到 `8.8.8.8:53`。
