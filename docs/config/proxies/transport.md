# 传输层配置

`vmess`、`vless`、`trojan` 节点的 `network` 字段选择传输层，可选 `tcp`（默认）/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`；`trojan` 的 `http`/`h2` 按 `tcp` 处理。对应选项分别填在 `ws-opts`（`ws` 与 `httpupgrade` 共用）、`http-opts`、`h2-opts`、`grpc-opts`、`xhttp-opts` 中。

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
=== "xhttp"
    ```{.yaml linenums="1"}
    proxies:
    - name: "xhttp-opts-example"
      type: vless
      server: server
      port: 443
      uuid: uuid
      udp: true
      tls: true
      network: xhttp
      alpn: [h2] # 默认 h2；h3 模式填 [h3]，HTTP/1.1 模式填 [http/1.1]
      # ech-opts: ...
      # reality-opts: ...
      # skip-cert-verify: false
      # name-cert-verify: example.com
      # fingerprint: ...
      # certificate: ...
      # private-key: ...
      servername: xxx.com
      client-fingerprint: chrome
      encryption: ""
      xhttp-opts:
        path: "/"
        host: xxx.com
        # mode: "stream-one" # Available: "stream-one", "stream-up" or "packet-up"
        # headers:
        #   X-Forwarded-For: ""
        # no-grpc-header: false
        # x-padding-bytes: "100-1000"
        # x-padding-obfs-mode: false
        # x-padding-key: x_padding
        # x-padding-header: Referer
        # x-padding-placement: queryInHeader # Available: queryInHeader, cookie, header, query
        # x-padding-method: repeat-x # Available: repeat-x, tokenish
        # uplink-http-method: POST # Available: POST, PUT, PATCH, DELETE
        # session-placement: path # Available: path, query, cookie, header
        # session-key: ""
        # session-table: "" # Available: "", "uuid", "ALPHABET", "Alphabet", "BASE36", "Base62", "HEX", "alphabet", "base36", "hex", "number"
        # session-length: "16-32"
        # seq-placement: path # Available: path, query, cookie, header
        # seq-key: ""
        # uplink-data-placement: body # Available: body, cookie, header
        # uplink-data-key: ""
        # uplink-chunk-size: 0 # only applicable when uplink-data-placement is not body
        # sc-max-each-post-bytes: 1000000
        # sc-min-posts-interval-ms: 30
        # reuse-settings: # aka XMUX
        #   max-concurrency: "16-32"
        #   max-connections: "0"
        #   c-max-reuse-times: "0"
        #   h-max-request-times: "600-900"
        #   h-max-reusable-secs: "1800-3000"
        #   h-keep-alive-period: 0
        # download-settings:
        #   ## xhttp part
        #   path: "/"
        #   host: xxx.com
        #   headers:
        #     X-Forwarded-For: ""
        #   reuse-settings: # aka XMUX
        #     max-concurrency: "16-32"
        #     max-connections: "0"
        #     c-max-reuse-times: "0"
        #     h-max-request-times: "600-900"
        #     h-max-reusable-secs: "1800-3000"
        #     h-keep-alive-period: 0
        #   ## proxy part
        #   server: server
        #   port: 443
        #   tls: true
        #   alpn: ...
        #   ech-opts: ...
        #   shadow-tls-opts: ...
        #   jls-opts: ...
        #   reality-opts: ...
        #   skip-cert-verify: false
        #   name-cert-verify: example.com
        #   fingerprint: ...
        #   certificate: ...
        #   private-key: ...
        #   servername: xxx.com
        #   client-fingerprint: chrome
    ```

## http-opts

`http` 传输层设置，仅传输层为 `http` 时生效

### http-opts.method

字符串，默认 `GET`。HTTP 请求方法

### http-opts.path

字符串数组。HTTP 请求路径列表，随机选用

### http-opts.headers

映射。HTTP 请求头，值为字符串数组

!!! note
    `h2` 传输层不做多路复用，需要多路复用时可使用 `grpc` 传输层或 sing-mux（见[通用字段](./index.md#smux)）。`h2` 传输层要求启用 TLS。

## h2-opts

`h2` 传输层设置，仅传输层为 `h2` 时生效

### h2-opts.host

字符串数组。主机域名列表；设置后客户端随机选择，服务端校验

### h2-opts.path

字符串，默认 `/`。HTTP 请求路径

## grpc-opts

`grpc` 传输层设置，仅传输层为 `grpc` 时生效

### grpc-opts.grpc-service-name

字符串。gRPC 服务名称

### grpc-opts.grpc-user-agent

字符串。gRPC User-Agent

### grpc-opts.ping-interval

整数，单位为秒，默认 `0`（关闭）。gRPC 心跳包间隔

### grpc-opts.max-connections

最大连接数量。默认值为 1 即只使用一条底层链接

与 `max-streams` 冲突

### grpc-opts.min-streams

在打开新连接之前，连接中的最小多路复用流数量

与 `max-streams` 冲突

### grpc-opts.max-streams

在打开新连接之前，连接中的最大多路复用流数量

与 `max-connections` 和 `min-streams` 冲突

## ws-opts

`ws`/`httpupgrade` 传输层设置，`network` 为 `ws` 或 `httpupgrade` 时生效。`httpupgrade` 等效于 `ws` 加 `v2ray-http-upgrade: true`。

### ws-opts.path

字符串。请求路径。

### ws-opts.headers

映射。请求头，键为头名、值为字符串；`Host` 头决定握手主机名。

### ws-opts.max-early-data

整数，默认 `0`。Early Data 首包长度阈值；大于 `0` 时首包数据经 `early-data-header-name` 指定的头（或路径查询参数）携带。

### ws-opts.early-data-header-name

字符串。携带 Early Data 的请求头名；为空时使用路径查询参数。

### ws-opts.v2ray-http-upgrade

布尔，默认 `false`。使用 HTTP Upgrade 握手而非 WebSocket 升级

### ws-opts.v2ray-http-upgrade-fast-open

布尔，默认 `false`。启用 HTTP Upgrade 的 fast open，握手完成前先行发送数据

## xhttp-opts

`xhttp` 传输层设置，仅传输层为 `xhttp` 时生效

默认使用 HTTP/2；设置 `alpn: [h3]` 改走 HTTP/3，设置 `alpn: [http/1.1]` 改走 HTTP/1.1。


### xhttp-opts.path

请求路径

### xhttp-opts.host

主机名

### xhttp-opts.mode

字符串，默认 `auto`。模式，可选 `auto`/`stream-one`/`stream-up`/`packet-up`

### xhttp-opts.headers

请求头

### xhttp-opts.no-grpc-header

设置 stream-up/one 上行是否发送`Content-Type: application/grpc`头伪装成 gRPC

### xhttp-opts.x-padding-bytes

客户端发的 request header 均默认包含 `Referer: ...?x_padding=XXX...` ，默认长度为 100-1000，每次请求随机，服务端默认会检查它是否在服务端允许的范围内

### xhttp-opts.x-padding-obfs-mode

启用填充混淆。为向后兼容，默认为 false

### xhttp-opts.x-padding-key

用于存储填充值的键名。其含义取决于 `x-padding-placement`：

* URL 中查询参数的名称（如果 placement 为 `queryInHeader`）
* cookie 的名称
* HTTP 标头的名称
* URL 查询参数的名称

### xhttp-opts.x-padding-header

HTTP 标头的名称。仅当 `x-padding-placement` 为 `header` 或 `queryInHeader` 时才相关

### xhttp-opts.x-padding-placement

定义填充值的放置位置。可选值：`queryInHeader`、`cookie`、`header`、`query`。仅当 `x-padding-obfs-mode` 为 true 时才有效

### xhttp-opts.x-padding-method

定义填充值的生成方式

* `repeat-x`：默认方法（一个包含 X 个字符的长序列）
* `tokenish`：生成一个随机的 Base62 标记

### xhttp-opts.uplink-http-method

更改用于上行数据传输的 HTTP 方法。使用任何支持请求体（例如 `PUT`、`PATCH`）且 CDN 允许的方法

### xhttp-opts.session-placement

会话 ID 的放置位置。选项：`path`, `query`, `cookie`, `header`

### xhttp-opts.session-key

会话 ID 的键名（如果放置位置为`path`，则不适用）

### xhttp-opts.session-table

生成会话 ID 时使用的字符表。可选值：`""`、`uuid`、`ALPHABET`、`Alphabet`、`BASE36`、`Base62`、`HEX`、`alphabet`、`base36`、`hex`、`number`

### xhttp-opts.session-length

会话 ID 长度范围。起始值不可为 `0`，总的 id 空间必须大于 21 亿，仅当 `session-table` 不为空或为 `uuid` 时生效

### xhttp-opts.seq-placement

序列号的放置位置。选项：`path`、`query`、`cookie`、`header`。如果`session-placement`设置为`path`，则`seq-placement`也必须设置为`path`

### xhttp-opts.seq-key

序列号的键名（如果放置位置为`path`，则不适用）

### xhttp-opts.uplink-data-placement

将拆分后的上行链路数据片段放置位置（仅适用于`packet-up`模式）。选项：`cookie` 或 `header`

### xhttp-opts.uplink-data-key

用于传递数据片段的键的基本名称。客户端会自动将数据分割成多个数据块，服务器会将它们重新组装起来

### xhttp-opts.uplink-chunk-size

每个上行链路数据块的最大大小（以字节为单位）（仅当 `uplink-data-placement` 不是 `body` 时适用）

最小值：64 字节

推荐值：

* 对于`cookie`放置：3072 字节（默认 3KB）
* 对于`header`放置：4096 字节（默认 4KB）

如果未指定，则会根据 `uplink-data-placement` 自动选择合适的默认值

### xhttp-opts.sc-max-each-post-bytes

客户端每个 POST 最多携带多少数据，默认值 1000000 即 1MB，该值应小于 CDN 等 HTTP 中间盒所允许的最大值，服务端也会拒绝大于该值的 POST

### xhttp-opts.sc-min-posts-interval-ms

基于单个代理请求，客户端发起 POST 请求的最小间隔，默认值 30 毫秒

### xhttp-opts.reuse-settings

链接复用设置（即 XMUX）

此项没有默认值，不填写则不开启链接复用，每次打开一个新的底层连接

### xhttp-opts.reuse-settings.max-concurrency

每条底层连接中最多同时存在多少代理请求，连接中的代理请求数量达到该值后会建立新的连接，以容纳更多的代理请求

### xhttp-opts.reuse-settings.max-connections

最多同时存在多少条连接，连接数达到该值前每个新的代理请求都会开启一条新的连接，此后会开始复用已有的连接

该值与 max-concurrency 冲突，只能二选一

### xhttp-opts.reuse-settings.c-max-reuse-times

一条连接最多被复用几次，复用该次数后将不会被分配新的代理请求，将在内部最后一条代理请求关闭后断开

### xhttp-opts.reuse-settings.h-max-request-times

一条连接最多累计承载多少次，该项计数不严谨，且 Golang 的 GET 请求有自动重试，故不建议填写

### xhttp-opts.reuse-settings.h-max-reusable-secs

TCP/QUIC 连接持续该时间后将不会被分配新的 HTTP 请求，将在内部最后一个 HTTP 请求关闭后断开

### xhttp-opts.reuse-settings.h-keep-alive-period

H2/H3 连接空闲时客户端发送保活包的间隔秒数，默认 `0`（使用协议默认间隔）。它是 XMUX 里唯一不允许填范围、且允许填负数（填 `-1` 关闭空闲保活包）的项，建议留 `0`。

### xhttp-opts.download-settings

上下行分离设置，映射。下行连接使用独立的服务器与 TLS 配置，未填写的项沿用上行参数。

可覆盖的项：`path`、`host`、`headers`、`reuse-settings`、`server`、`port`、`tls`、`alpn`、`servername`、`client-fingerprint`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`、`ech-opts`、`reality-opts`、`shadow-tls-opts`、`jls-opts`，含义与节点同名字段相同（见 [TLS 配置](./tls.md)）。`shadow-tls-opts` 填写空映射可单独关闭下行的 ShadowTLS。

