# 传输层配置

`vmess`、`vless`、`trojan` 的 `network` 选择传输层。

可选值 `tcp`（默认）/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`。`trojan` 的 `http`/`h2` 按 `tcp` 处理。

选项分别填在 `ws-opts`（`ws` 与 `httpupgrade` 共用）、`http-opts`、`h2-opts`、`grpc-opts`、`xhttp-opts` 中。

xhttp 见 [xhttp](./transport/xhttp.md)。

=== "http"
    ```{.yaml linenums="1"}
    proxies:
    - name: "http-opts-example"
      type: xxxxx
      network: http
      http-opts:
        method: "GET"
        path:
        - '/'
        - '/video'
        headers:
          Connection:
          - keep-alive
    ```

=== "h2"
    ```{.yaml linenums="1"}
    proxies:
    - name: "h2-opts-example"
      type: xxxxx
      network: h2
      h2-opts:
        host:
        - example.com
        path: /
    ```

=== "grpc"
    ```{.yaml linenums="1"}
    proxies:
    - name: "grpc-opts-example"
      type: xxxxx
      network: grpc
      grpc-opts:
        grpc-service-name: example
        # grpc-user-agent:
        # ping-interval: 0
        # max-connections: 1
        # min-streams: 0
        # max-streams: 0
    ```
=== "ws"
    ```{.yaml linenums="1"}
    proxies:
    - name: "ws-opts-example"
      type: xxxxx
      network: ws
      ws-opts:
        path: /path
        headers:
          Host: example.com
        max-early-data:
        early-data-header-name:
        v2ray-http-upgrade: false
        v2ray-http-upgrade-fast-open: false
    ```
=== "httpupgrade"
    ```{.yaml linenums="1"}
    proxies:
    - name: "httpupgrade-opts-example"
      type: vless
      server: server
      port: 443
      uuid: uuid
      tls: true
      network: httpupgrade
      ws-opts:
        path: /path
        headers:
          Host: example.com
    ```

## http-opts

`http` 传输层设置，仅传输层为 `http` 时生效

### http-opts.method

HTTP 请求方法，默认 `GET`

### http-opts.path

HTTP 请求路径列表（字符串数组），随机选用。

### http-opts.headers

HTTP 请求头，值为字符串数组。

!!! note
    `h2` 传输层要求启用 TLS。

## h2-opts

`h2` 传输层设置，仅传输层为 `h2` 时生效

### h2-opts.host

主机域名列表（字符串数组）；设置后客户端随机选择，服务端校验。

### h2-opts.path

HTTP 请求路径，默认 `/`

## grpc-opts

`grpc` 传输层设置，仅传输层为 `grpc` 时生效

### grpc-opts.grpc-service-name

gRPC 服务名称。

### grpc-opts.grpc-user-agent

gRPC User-Agent。

### grpc-opts.ping-interval

gRPC 心跳包间隔，默认 `0` 秒（关闭）

### grpc-opts.max-connections

最大连接数量，默认 `0`。`0` 时连接数按对端流上限动态增减；大于 `0` 时连接池达到该数量后复用已有连接，此时 `max-streams` 不参与判定。

### grpc-opts.min-streams

在打开新连接之前，连接中的最小多路复用流数量。仅 `max-connections` 大于 `0` 时参与判定：最空连接的流数低于此值时复用该连接。

### grpc-opts.max-streams

在打开新连接之前，连接中的最大多路复用流数量。仅 `max-connections` 为 `0` 时参与判定：最空连接的流数达到此值时打开新连接。

## ws-opts

`ws`/`httpupgrade` 传输层设置，`network` 为 `ws` 或 `httpupgrade` 时生效。`httpupgrade` 等效于 `ws` 加 `v2ray-http-upgrade: true`。

### ws-opts.path

请求路径。

### ws-opts.headers

请求头，键为头名、值为字符串；`Host` 头决定握手主机名。

### ws-opts.max-early-data

Early Data 首包长度阈值，默认 `0`。大于 `0` 时，首包数据以 base64（URL-safe、无填充）经 `early-data-header-name` 指定的头携带；该头为空时直接拼在请求路径末尾。

### ws-opts.early-data-header-name

携带 Early Data 的请求头名；为空时 Early Data 的 base64 拼在请求路径末尾。

### ws-opts.v2ray-http-upgrade

使用 HTTP Upgrade 握手而非 WebSocket 升级，默认关闭。

### ws-opts.v2ray-http-upgrade-fast-open

启用 HTTP Upgrade 的 fast open，握手完成前先行发送数据，默认关闭。
