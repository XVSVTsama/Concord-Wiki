# 流量隧道

流量转发隧道，可以转发 tcp/udp 流量，也可经过代理转发。

监听本地地址，把流量转发到固定目标。

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,114.114.114.114:53,proxy
- network: [tcp, udp]
  address: 127.0.0.1:7777
  target: example.com:443
  proxy: proxy
```

每条隧道有单行、多行两种写法。两者等价。

## 单行

```{.yaml linenums="1"}
tunnels:
- tcp/udp,127.0.0.1:6553,8.8.8.8:53,proxy
```

单行顺序分别对应多行的 `network`/`address`/`target`/`proxy`。其中 `proxy` 可省略：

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

需要监听的网络类型。

可选值 `tcp/udp`，可同时填写两者。

单行写法以 `/` 连接，如 `tcp/udp`。多行写法为字符串列表。

### address

本地监听地址，格式为 `主机:端口`。

主机为 IP 字面量或 `localhost`，也可省略。如 `:6553`，监听所有 IPv4 地址。

### target

转发的目标地址，格式为 `主机:端口`。

主机可为域名或 IP。端口必填。

### proxy

可选项，经过某个 `proxies`/`proxy-groups` 发送流量，填写其名称。

不填时由运行模式与路由规则决定出站。填写的名称不存在时，加载配置报错。

如上示例，访问 `127.0.0.1:6553` 即经 `proxy` 访问 `8.8.8.8:53`。
