# xhttp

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
        # mode: "stream-one" # 可选值 "stream-one"、"stream-up"、"packet-up"
        # headers:
        #   X-Forwarded-For: ""
        # no-grpc-header: false
        # x-padding-bytes: "100-1000"
        # x-padding-obfs-mode: false
        # x-padding-key: x_padding
        # x-padding-header: Referer
        # x-padding-placement: queryInHeader # 可选值 queryInHeader、cookie、header、query
        # x-padding-method: repeat-x # 可选值 repeat-x、tokenish
        # uplink-http-method: POST # 可选值 POST、PUT、PATCH、DELETE
        # session-placement: path # 可选值 path、query、cookie、header
        # session-key: ""
        # session-table: "" # 可选值 ""、"uuid"、"ALPHABET"、"Alphabet"、"BASE36"、"Base62"、"HEX"、"alphabet"、"base36"、"hex"、"number"
        # session-length: "16-32"
        # seq-placement: path # 可选值 path、query、cookie、header
        # seq-key: ""
        # uplink-data-placement: body # 可选值 body、cookie、header
        # uplink-data-key: ""
        # uplink-chunk-size: 0 # 仅 uplink-data-placement 不是 body 时适用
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

## xhttp-opts

只有将 `network` 设为 `xhttp` 时才会读取本组参数。

默认通过 HTTP/2 传输；把 `alpn` 设为 `[h3]` 时改用 HTTP/3，设为 `[http/1.1]` 时则改用 HTTP/1.1。

### xhttp-opts.path

请求使用的路径。

### xhttp-opts.host

请求使用的主机名。

### xhttp-opts.mode

传输模式，可选 `auto`、`stream-one`、`stream-up`、`packet-up`，默认 `auto`。

### xhttp-opts.headers

附加的请求头。

### xhttp-opts.no-grpc-header

决定 `stream-up` 与 `stream-one` 的上行是否发送 `Content-Type: application/grpc`，以便伪装成 gRPC 流量。

### xhttp-opts.x-padding-bytes

客户端请求头默认会带上形如 `Referer: ...?x_padding=XXX...` 的字段。填充长度默认落在 100 到 1000 之间，每次请求随机取值，服务端会核对它是否位于允许的范围内。

### xhttp-opts.x-padding-obfs-mode

是否启用填充混淆，默认 `false`，以保持对旧行为的兼容。

### xhttp-opts.x-padding-key

存放填充值所用的键名，其具体含义由 `x-padding-placement` 决定：

* `queryInHeader`：在 `x-padding-header` 指定的请求头（例如 `Referer`）的值里，作为 URL 查询参数的名称；例如 `Referer: https://example.com/?x_padding=填充值` 中的 `x_padding` 就是查询参数名。
* `cookie`：作为 cookie 的名称。
* `header`：这种放置方式不使用本项，请求头名称由 `x-padding-header` 给出。
* `query`：作为请求 URL 中查询参数的名称。

### xhttp-opts.x-padding-header

请求头名称；只有当 `x-padding-placement` 取 `header` 或 `queryInHeader` 时才有意义。

### xhttp-opts.x-padding-placement

填充值放在哪里，可选 `queryInHeader`、`cookie`、`header`、`query`；只有在 `x-padding-obfs-mode` 为 `true` 时才生效。

### xhttp-opts.x-padding-method

填充值的生成算法：

* `repeat-x`：默认值，生成由 X 个字符组成的连续序列。
* `tokenish`：生成一个随机的 Base62 标记。

### xhttp-opts.uplink-http-method

上行数据发送时使用的 HTTP 方法；只要 CDN 允许且方法支持请求体（例如 `PUT`、`PATCH`），都可以使用。

### xhttp-opts.session-placement

会话 ID 放置的位置，可选 `path`、`query`、`cookie`、`header`。

### xhttp-opts.session-key

会话 ID 使用的键名；当放置位置是 `path` 时本项不适用。

### xhttp-opts.session-table

生成会话 ID 时采用的字符表，可选 `""`、`uuid`、`ALPHABET`、`Alphabet`、`BASE36`、`Base62`、`HEX`、`alphabet`、`base36`、`hex`、`number`。

### xhttp-opts.session-length

会话 ID 的长度范围。起始值不能为 `0`，并且整个 ID 空间必须大于 21 亿；只有当 `session-table` 非空或为 `uuid` 时才生效。

### xhttp-opts.seq-placement

序列号的放置位置，可选 `path`、`query`、`cookie`、`header`。若 `session-placement` 用了 `path`，序列号也必须放在 `path`。

### xhttp-opts.seq-key

序列号的键名；放在 `path` 时不需要。

### xhttp-opts.uplink-data-placement

拆分后的上行数据片段放在何处，只在 `packet-up` 模式下使用，可选 `cookie` 或 `header`。

### xhttp-opts.uplink-data-key

承载数据片段的键名的基础形式；客户端会自动切分数据块，由服务端负责重组。

### xhttp-opts.uplink-chunk-size

每个上行数据块的最大尺寸，单位为字节；仅当 `uplink-data-placement` 不是 `body` 时适用。

填写值不得小于 64 字节。


* `cookie`：此时默认 3072 字节
* `header`：此时默认 4096 字节

未显式指定时，会根据 `uplink-data-placement` 自动选定对应的默认值。

### xhttp-opts.sc-max-each-post-bytes

客户端单个 POST 请求可以携带的最大数据量，默认 `1000000`（即 1 MB）。

### xhttp-opts.sc-min-posts-interval-ms

同一个代理请求内，客户端相邻两次 POST 之间的最短间隔，默认 `30` 毫秒。

### xhttp-opts.reuse-settings

连接复用相关的设置（XMUX）。

这一组选项没有默认值；若不填写，连接复用不会开启，每个代理请求都会新开一条底层连接。

### xhttp-opts.reuse-settings.max-concurrency

每条底层连接同时承载的代理请求上限；到达该值后再建立新连接。

### xhttp-opts.reuse-settings.max-connections

允许同时存在的底层连接总数。达到该值之前，每个新请求都使用新连接；达到之后则复用已有连接。

本项与 `max-concurrency` 互斥，只能选用其中一个。

### xhttp-opts.reuse-settings.c-max-reuse-times

单条连接最多能被复用多少次。次数用满后不再往它上面分配请求，等内部最后一个请求结束后即关闭。

### xhttp-opts.reuse-settings.h-max-request-times

单条连接累计可处理的请求次数上限。这个计数本身并不严格，而且 Golang 的 GET 请求会自动重试。

### xhttp-opts.reuse-settings.h-max-reusable-secs

TCP 或 QUIC 连接存活超过该秒数后，不再向其分配新的 HTTP 请求，待其中最后一个请求完成后关闭。

### xhttp-opts.reuse-settings.h-keep-alive-period

H2/H3 连接空闲期间发送保活包的间隔秒数，默认 `0`，表示采用协议自身的间隔。它是 XMUX 里唯一不允许写成范围且允许取负数的选项，设为 `-1` 即关闭空闲保活。

### xhttp-opts.download-settings

用于上下行分离：下行连接可以使用单独的服务器与 TLS 参数，没有指定的项继续沿用上行配置。

可以在此覆盖的字段有：

- `path`
- `host`
- `headers`
- `reuse-settings`
- `server`
- `port`
- `tls`
- `alpn`
- `servername`
- `client-fingerprint`
- `skip-cert-verify`
- `name-cert-verify`
- `fingerprint`
- `certificate`
- `private-key`
- `ech-opts`
- `reality-opts`
- `shadow-tls-opts`
- `jls-opts`

这些字段的含义与节点上的同名字段一致，参见 [TLS 配置](../tls.md)。把 `shadow-tls-opts` 写为空映射，就能单独关闭下行的 ShadowTLS。
