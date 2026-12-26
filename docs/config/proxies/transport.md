# 传输层配置

`vmess`、`vless`、`trojan` 通过 `network` 字段指名所使用的传输层。

可取 `tcp`（默认）、`ws`、`httpupgrade`、`http`、`h2`、`grpc`、`xhttp`；对 `trojan` 而言，`http` 与 `h2` 都会按 `tcp` 处理。

各传输层的参数分别放在 `ws-opts`（`ws`、`httpupgrade` 共用）、`http-opts`、`h2-opts`、`grpc-opts` 和 `xhttp-opts` 下。

`xhttp` 的完整说明另见 [xhttp](./transport/xhttp.md)。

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

仅在 `network: http` 时使用的设置。

### http-opts.method

HTTP 请求所用的方法，默认 `GET`。

### http-opts.path

请求路径的候选列表（字符串数组），每次从中随机挑一个。

### http-opts.headers

附加的 HTTP 请求头，各项取值为字符串数组。

!!! note
    使用 `h2` 传输层时必须同时启用 TLS。

## h2-opts

仅在 `network: h2` 时生效的设置。

### h2-opts.host

主机名列表（字符串数组）。客户端会在其中随机挑选一个，服务端则据此校验。

### h2-opts.path

HTTP 请求路径，默认 `/`。

## grpc-opts

仅在 `network: grpc` 时生效的设置。

### grpc-opts.grpc-service-name

指定 gRPC 的服务名称。

### grpc-opts.grpc-user-agent

发送请求时使用的 gRPC User-Agent。

### grpc-opts.ping-interval

gRPC 心跳包发送间隔，默认 `0` 秒，表示关闭心跳。

### grpc-opts.max-connections

连接池允许的最大连接数，默认 `0`，此时连接数会随对端流上限动态变化；若设为大于 `0`，连接池到达该数量后只复用现有连接，`max-streams` 不再参与判断。

### grpc-opts.min-streams

新建连接前，单条连接至少要容纳多少条多路复用流。只有在 `max-connections` 大于 `0` 时才参与判断：流量最少的那条连接未达到此值时，新流复用它。

### grpc-opts.max-streams

新建连接前，单条连接已承载的多路复用流上限。只有 `max-connections` 为 `0` 时才参与判断：流量最少的那条连接达到此值就新建连接。

## ws-opts

供 `ws` 与 `httpupgrade` 使用的参数，在 `network` 为这两者之一时生效。`httpupgrade` 等价于 `ws` 再打开 `v2ray-http-upgrade: true`。

### ws-opts.path

握手请求的路径。

### ws-opts.headers

握手附带的请求头，键是头名、值是字符串；其中 `Host` 决定握手时使用的主机名。

### ws-opts.max-early-data

Early Data 首包的发送长度阈值，默认 `0`。设为大于 `0` 时，首包会做 URL-safe 且无填充的 base64 编码，放进 `early-data-header-name` 指定的请求头；若该头名为空，则直接附加在请求路径末尾。

### ws-opts.early-data-header-name

承载 Early Data 的请求头名称。留空时，Early Data 的 base64 内容会拼到请求路径后面。

### ws-opts.v2ray-http-upgrade

改用 HTTP Upgrade 完成握手，而不走 WebSocket 升级流程，默认关闭。

### ws-opts.v2ray-http-upgrade-fast-open

为 HTTP Upgrade 开启 fast open，在握手结束前就先行发出数据，默认关闭。
