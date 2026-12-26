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

This group of parameters is read only when `network` is set to `xhttp`.

By default, transmission goes over HTTP/2; setting `alpn` to `[h3]` switches to HTTP/3, and setting it to `[http/1.1]` switches to HTTP/1.1.

### xhttp-opts.path

Path used for requests.

### xhttp-opts.host

Host name used for requests.

### xhttp-opts.mode

Transport mode; can be `auto`, `stream-one`, `stream-up`, or `packet-up`, default `auto`.

### xhttp-opts.headers

Additional request headers.

### xhttp-opts.no-grpc-header

Determines whether the uplink of `stream-up` and `stream-one` sends `Content-Type: application/grpc`, so as to masquerade as gRPC traffic.

### xhttp-opts.x-padding-bytes

Client request headers include a field of the form `Referer: ...?x_padding=XXX...` by default. The padding length falls between 100 and 1000 by default and is chosen randomly for each request, and the server checks whether it is within the allowed range.

### xhttp-opts.x-padding-obfs-mode

Whether to enable padding obfuscation; default `false`, to maintain compatibility with the old behavior.

### xhttp-opts.x-padding-key

The key name used to store the padding value; its specific meaning is determined by `x-padding-placement`:

* `queryInHeader`: within the value of the request header specified by `x-padding-header` (such as `Referer`), it is used as the name of a URL query parameter; for example, in `Referer: https://example.com/?x_padding=padding-value`, `x_padding` is the query parameter name.
* `cookie`: used as the cookie name.
* `header`: this placement does not use this option; the request header name is given by `x-padding-header`.
* `query`: used as the name of a query parameter in the request URL.

### xhttp-opts.x-padding-header

Request header name; meaningful only when `x-padding-placement` is `header` or `queryInHeader`.

### xhttp-opts.x-padding-placement

Where the padding value is placed; can be `queryInHeader`, `cookie`, `header`, or `query`; effective only when `x-padding-obfs-mode` is `true`.

### xhttp-opts.x-padding-method

Algorithm for generating the padding value:

* `repeat-x`: default value; generates a contiguous sequence consisting of X characters.
* `tokenish`: generates a random Base62 token.

### xhttp-opts.uplink-http-method

HTTP method used when sending uplink data; any method can be used as long as the CDN allows it and the method supports a request body (e.g. `PUT`, `PATCH`).

### xhttp-opts.session-placement

Where the session ID is placed; can be `path`, `query`, `cookie`, or `header`.

### xhttp-opts.session-key

Key name used by the session ID; not applicable when the placement is `path`.

### xhttp-opts.session-table

Character table used when generating the session ID; can be `""`, `uuid`, `ALPHABET`, `Alphabet`, `BASE36`, `Base62`, `HEX`, `alphabet`, `base36`, `hex`, or `number`.

### xhttp-opts.session-length

Length range of the session ID. The starting value cannot be `0`, and the entire ID space must be greater than 2.1 billion; effective only when `session-table` is non-empty or is `uuid`.

### xhttp-opts.seq-placement

Where the sequence number is placed; can be `path`, `query`, `cookie`, or `header`. If `session-placement` uses `path`, the sequence number must also be placed in `path`.

### xhttp-opts.seq-key

Key name of the sequence number; not needed when placed in `path`.

### xhttp-opts.uplink-data-placement

Where the split uplink data fragments are placed; used only in `packet-up` mode; can be `cookie` or `header`.

### xhttp-opts.uplink-data-key

Base form of the key name carrying data fragments; the client splits data chunks automatically, and the server is responsible for reassembly.

### xhttp-opts.uplink-chunk-size

Maximum size of each uplink data chunk, in bytes; applicable only when `uplink-data-placement` is not `body`.

The filled-in value must not be less than 64 bytes.


* `cookie`: defaults to 3072 bytes in this case
* `header`: defaults to 4096 bytes in this case

When not explicitly specified, the corresponding default value is automatically selected according to `uplink-data-placement`.

### xhttp-opts.sc-max-each-post-bytes

Maximum amount of data a single client POST request can carry; default `1000000` (i.e. 1 MB).

### xhttp-opts.sc-min-posts-interval-ms

Minimum interval between two consecutive client POSTs within the same proxy request; default `30` milliseconds.

### xhttp-opts.reuse-settings

Connection reuse-related settings (XMUX).

This group of options has no default values; if not filled in, connection reuse is not enabled, and each proxy request opens a new underlying connection.

### xhttp-opts.reuse-settings.max-concurrency

Upper limit on proxy requests carried simultaneously by each underlying connection; once this value is reached, a new connection is established.

### xhttp-opts.reuse-settings.max-connections

Total number of underlying connections allowed to exist simultaneously. Before this value is reached, each new request uses a new connection; after it is reached, existing connections are reused.

This option and `max-concurrency` are mutually exclusive; only one of them can be chosen.

### xhttp-opts.reuse-settings.c-max-reuse-times

Maximum number of times a single connection can be reused. Once the count is exhausted, no more requests are assigned to it, and it is closed after the last internal request finishes.

### xhttp-opts.reuse-settings.h-max-request-times

Upper limit on the cumulative number of requests a single connection can handle. This count itself is not strict, and Golang GET requests are retried automatically.

### xhttp-opts.reuse-settings.h-max-reusable-secs

After a TCP or QUIC connection has lived longer than this number of seconds, no new HTTP requests are assigned to it; it is closed after the last request in it completes.

### xhttp-opts.reuse-settings.h-keep-alive-period

Interval in seconds for sending keepalive packets while an H2/H3 connection is idle; default `0`, meaning the protocol's own interval is used. It is the only option in XMUX that does not allow ranges and allows negative values; setting it to `-1` disables idle keepalive.

### xhttp-opts.download-settings

Used for separating uplink and downlink: downlink connections can use a separate server and TLS parameters, and items not specified continue to use the uplink configuration.

The fields that can be overridden here are:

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

The meanings of these fields are the same as those of the fields of the same name on the node; see [TLS Configuration](../tls.md). Writing `shadow-tls-opts` as an empty mapping disables ShadowTLS for the downlink alone.
