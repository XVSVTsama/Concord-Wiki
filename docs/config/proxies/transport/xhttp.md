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

`xhttp` 传输层设置，仅传输层为 `xhttp` 时生效

默认走 HTTP/2，`alpn: [h3]` 时改走 HTTP/3，`alpn: [http/1.1]` 时改走 HTTP/1.1。

### xhttp-opts.path

请求路径。

### xhttp-opts.host

主机名。

### xhttp-opts.mode

模式，可选 `auto`/`stream-one`/`stream-up`/`packet-up`，默认 `auto`

### xhttp-opts.headers

请求头。

### xhttp-opts.no-grpc-header

stream-up/one 上行是否发送 `Content-Type: application/grpc` 头伪装成 gRPC。

### xhttp-opts.x-padding-bytes

客户端请求头默认包含 `Referer: ...?x_padding=XXX...`。填充长度默认 100-1000，每次请求随机，服务端会检查是否在允许范围内。

### xhttp-opts.x-padding-obfs-mode

启用填充混淆，默认 `false`（为向后兼容）

### xhttp-opts.x-padding-key

存储填充值的键名，含义取决于 `x-padding-placement`：

* `queryInHeader`：`x-padding-header` 指定标头（如 `Referer`）的值中，URL 查询参数的名称，如 `Referer: https://example.com/?x_padding=填充值` 中的 `x_padding`
* `cookie`：cookie 的名称
* `header`：不使用本项，标头名由 `x-padding-header` 指定
* `query`：请求 URL 中查询参数的名称

### xhttp-opts.x-padding-header

HTTP 标头名称，仅 `x-padding-placement` 为 `header` 或 `queryInHeader` 时相关。

### xhttp-opts.x-padding-placement

填充值的放置位置，可选值 `queryInHeader`/`cookie`/`header`/`query`，仅 `x-padding-obfs-mode` 为 `true` 时有效。

### xhttp-opts.x-padding-method

填充值的生成方式。

* `repeat-x`：默认，X 个字符的长序列
* `tokenish`：生成一个随机的 Base62 标记

### xhttp-opts.uplink-http-method

上行数据传输的 HTTP 方法，可用任何支持请求体（如 `PUT`、`PATCH`）且 CDN 允许的方法。

### xhttp-opts.session-placement

会话 ID 的放置位置，可选 `path`/`query`/`cookie`/`header`

### xhttp-opts.session-key

会话 ID 的键名，放置位置为 `path` 时不适用。

### xhttp-opts.session-table

生成会话 ID 的字符表，可选值 `""`/`uuid`/`ALPHABET`/`Alphabet`/`BASE36`/`Base62`/`HEX`/`alphabet`/`base36`/`hex`/`number`

### xhttp-opts.session-length

会话 ID 长度范围，起始值不可为 `0`，总 ID 空间必须大于 21 亿，仅 `session-table` 不为空或为 `uuid` 时生效。

### xhttp-opts.seq-placement

序列号的放置位置，可选 `path`/`query`/`cookie`/`header`。`session-placement` 为 `path` 时，`seq-placement` 也必须为 `path`

### xhttp-opts.seq-key

序列号的键名，放置位置为 `path` 时不适用。

### xhttp-opts.uplink-data-placement

拆分后的上行数据片段的放置位置，仅 `packet-up` 模式，可选 `cookie`/`header`

### xhttp-opts.uplink-data-key

传递数据片段的键的基本名称，客户端自动分割数据块，服务端重新组装。

### xhttp-opts.uplink-chunk-size

每个上行数据块的最大大小，单位为字节，仅 `uplink-data-placement` 不是 `body` 时适用。

最小 64 字节。


* `cookie`：默认 3072 字节
* `header`：默认 4096 字节

未指定时按 `uplink-data-placement` 自动选择默认值。

### xhttp-opts.sc-max-each-post-bytes

客户端每个 POST 最多携带的数据量，默认 1000000（1MB）。

### xhttp-opts.sc-min-posts-interval-ms

单个代理请求下，客户端发起 POST 的最小间隔，默认 30 毫秒。

### xhttp-opts.reuse-settings

连接复用设置（XMUX）

无默认值。不填写则不开启连接复用，每次打开新的底层连接。

### xhttp-opts.reuse-settings.max-concurrency

每条底层连接中最多同时存在的代理请求数，达到该值后建立新连接。

### xhttp-opts.reuse-settings.max-connections

最多同时存在的连接数。达到该值前，每个新代理请求都开启新连接，此后复用已有连接。

与 `max-concurrency` 冲突，二选一。

### xhttp-opts.reuse-settings.c-max-reuse-times

一条连接最多被复用的次数。达到后不再分配新代理请求，内部最后一条代理请求关闭后断开。

### xhttp-opts.reuse-settings.h-max-request-times

一条连接最多累计使用多少次请求。该项计数不严谨，且 Golang 的 GET 请求有自动重试。

### xhttp-opts.reuse-settings.h-max-reusable-secs

TCP/QUIC 连接持续该时间后不再分配新 HTTP 请求，内部最后一个 HTTP 请求关闭后断开。

### xhttp-opts.reuse-settings.h-keep-alive-period

H2/H3 连接空闲时发送保活包的间隔秒数，默认 `0`（协议默认间隔）。XMUX 中唯一不允许填范围、允许填负数的项，填 `-1` 关闭空闲保活包。

### xhttp-opts.download-settings

上下行分离设置。下行连接使用独立的服务器与 TLS 配置，未填写的项沿用上行参数。

可覆盖的项：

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

含义与节点同名字段相同，见 [TLS 配置](../tls.md)。`shadow-tls-opts` 填写空映射，可单独关闭下行的 ShadowTLS。
