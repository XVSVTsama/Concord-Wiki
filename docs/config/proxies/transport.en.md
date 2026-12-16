# Transport Layer Configuration

The `network` field of `vmess`, `vless`, and `trojan` selects the transport layer.

Possible values: `tcp` (default)/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`. For `trojan`, `http`/`h2` are treated as `tcp`.

Options go in `ws-opts` (shared by `ws` and `httpupgrade`), `http-opts`, `h2-opts`, `grpc-opts`, and `xhttp-opts` respectively.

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
      alpn: [h2] # default h2; for h3 mode use [h3], for HTTP/1.1 mode use [http/1.1]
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
        # mode: "stream-one" # options "stream-one", "stream-up", "packet-up"
        # headers:
        #   X-Forwarded-For: ""
        # no-grpc-header: false
        # x-padding-bytes: "100-1000"
        # x-padding-obfs-mode: false
        # x-padding-key: x_padding
        # x-padding-header: Referer
        # x-padding-placement: queryInHeader # options queryInHeader, cookie, header, query
        # x-padding-method: repeat-x # options repeat-x, tokenish
        # uplink-http-method: POST # options POST, PUT, PATCH, DELETE
        # session-placement: path # options path, query, cookie, header
        # session-key: ""
        # session-table: "" # options "", "uuid", "ALPHABET", "Alphabet", "BASE36", "Base62", "HEX", "alphabet", "base36", "hex", "number"
        # session-length: "16-32"
        # seq-placement: path # options path, query, cookie, header
        # seq-key: ""
        # uplink-data-placement: body # options body, cookie, header
        # uplink-data-key: ""
        # uplink-chunk-size: 0 # only applies when uplink-data-placement is not body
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

`http` transport layer settings; effective only when the transport layer is `http`.

### http-opts.method

The HTTP request method. Default: `GET`.

### http-opts.path

The list of HTTP request paths (an array of strings); one is chosen at random.

### http-opts.headers

HTTP request headers; values are arrays of strings.

!!! note
    The `h2` transport layer does not perform multiplexing. When multiplexing is needed, use the `grpc` transport layer or sing-mux (see [Common Fields](./index.md#smux)). The `h2` transport layer requires TLS to be enabled.

## h2-opts

`h2` transport layer settings; effective only when the transport layer is `h2`.

### h2-opts.host

The list of host domain names (an array of strings); when set, the client chooses one at random and the server verifies it.

### h2-opts.path

The HTTP request path. Default: `/`.

## grpc-opts

`grpc` transport layer settings; effective only when the transport layer is `grpc`.

### grpc-opts.grpc-service-name

The gRPC service name.

### grpc-opts.grpc-user-agent

The gRPC User-Agent.

### grpc-opts.ping-interval

The gRPC heartbeat interval. Default: `0` seconds (disabled).

### grpc-opts.max-connections

The maximum number of connections. The default value 1 means only one underlying connection is used.

Conflicts with `max-streams`.

### grpc-opts.min-streams

The minimum number of multiplexed streams in a connection before a new connection is opened.

Conflicts with `max-streams`.

### grpc-opts.max-streams

The maximum number of multiplexed streams in a connection before a new connection is opened.

Conflicts with `max-connections` and `min-streams`.

## ws-opts

`ws`/`httpupgrade` transport layer settings; effective when `network` is `ws` or `httpupgrade`. `httpupgrade` is equivalent to `ws` plus `v2ray-http-upgrade: true`.

### ws-opts.path

The request path.

### ws-opts.headers

Request headers; keys are header names and values are strings. The `Host` header determines the handshake host name.

### ws-opts.max-early-data

The Early Data first-packet length threshold. Default: `0`. When greater than `0`, the first packet's data is carried in the header specified by `early-data-header-name` (or in a path query parameter).

### ws-opts.early-data-header-name

The name of the request header carrying Early Data; when empty, a path query parameter is used.

### ws-opts.v2ray-http-upgrade

Uses an HTTP Upgrade handshake instead of a WebSocket upgrade. Disabled by default.

### ws-opts.v2ray-http-upgrade-fast-open

Enables fast open for HTTP Upgrade, sending data before the handshake completes. Disabled by default.

## xhttp-opts

`xhttp` transport layer settings; effective only when the transport layer is `xhttp`.

HTTP/2 is used by default; with `alpn: [h3]` it switches to HTTP/3, and with `alpn: [http/1.1]` to HTTP/1.1.

### xhttp-opts.path

The request path.

### xhttp-opts.host

The host name.

### xhttp-opts.mode

The mode. Possible values: `auto`/`stream-one`/`stream-up`/`packet-up`. Default: `auto`.

### xhttp-opts.headers

Request headers.

### xhttp-opts.no-grpc-header

Whether the stream-up/one uplink sends a `Content-Type: application/grpc` header to masquerade as gRPC.

### xhttp-opts.x-padding-bytes

By default the client request headers include `Referer: ...?x_padding=XXX...`. The padding length defaults to 100-1000, randomized on each request; the server checks that it is within the allowed range.

### xhttp-opts.x-padding-obfs-mode

Enables padding obfuscation. Default: `false` (for backward compatibility).

### xhttp-opts.x-padding-key

The key name storing the padding value; its meaning depends on `x-padding-placement`:

* `queryInHeader`: the name of the URL query parameter in the value of the header specified by `x-padding-header` (such as `Referer`), e.g. `x_padding` in `Referer: https://example.com/?x_padding=<padding value>`
* `cookie`: the cookie name
* `header`: this option is not used; the header name is specified by `x-padding-header`
* `query`: the name of the query parameter in the request URL

### xhttp-opts.x-padding-header

The HTTP header name; relevant only when `x-padding-placement` is `header` or `queryInHeader`.

### xhttp-opts.x-padding-placement

Where the padding value is placed. Possible values: `queryInHeader`/`cookie`/`header`/`query`. Effective only when `x-padding-obfs-mode` is `true`.

### xhttp-opts.x-padding-method

How the padding value is generated.

* `repeat-x`: the default; a long sequence of X characters
* `tokenish`: generates a random Base62 token

### xhttp-opts.uplink-http-method

The HTTP method for uplink data transfer. Any method that supports a request body (such as `PUT` or `PATCH`) and is allowed by the CDN can be used.

### xhttp-opts.session-placement

Where the session ID is placed. Possible values: `path`/`query`/`cookie`/`header`.

### xhttp-opts.session-key

The key name of the session ID; not applicable when the placement is `path`.

### xhttp-opts.session-table

The character table used to generate the session ID. Possible values: `""`/`uuid`/`ALPHABET`/`Alphabet`/`BASE36`/`Base62`/`HEX`/`alphabet`/`base36`/`hex`/`number`.

### xhttp-opts.session-length

The session ID length range. The starting value must not be `0`, and the total ID space must be greater than 2.1 billion. Effective only when `session-table` is non-empty or is `uuid`.

### xhttp-opts.seq-placement

Where the sequence number is placed. Possible values: `path`/`query`/`cookie`/`header`. When `session-placement` is `path`, `seq-placement` must also be `path`.

### xhttp-opts.seq-key

The key name of the sequence number; not applicable when the placement is `path`.

### xhttp-opts.uplink-data-placement

Where the split uplink data chunks are placed; `packet-up` mode only. Possible values: `cookie`/`header`.

### xhttp-opts.uplink-data-key

The base name of the key carrying the data chunks. The client splits the data chunks automatically and the server reassembles them.

### xhttp-opts.uplink-chunk-size

The maximum size of each uplink data chunk, in bytes; applicable only when `uplink-data-placement` is not `body`.

Minimum: 64 bytes.

Recommended values:

* `cookie` placement: 3072 bytes (default 3KB)
* `header` placement: 4096 bytes (default 4KB)

When not specified, the default is chosen automatically according to `uplink-data-placement`.

### xhttp-opts.sc-max-each-post-bytes

The maximum amount of data the client carries in each POST. Default: 1000000 (1MB). It should be less than the maximum allowed by HTTP middleboxes such as CDNs; the server also rejects POSTs larger than this value.

### xhttp-opts.sc-min-posts-interval-ms

The minimum interval at which the client initiates POSTs under a single proxy request. Default: 30 milliseconds.

### xhttp-opts.reuse-settings

Connection reuse settings (XMUX).

No default value. If not set, connection reuse is not enabled and a new underlying connection is opened each time.

### xhttp-opts.reuse-settings.max-concurrency

The maximum number of proxy requests that can exist simultaneously in each underlying connection; a new connection is established once this value is reached.

### xhttp-opts.reuse-settings.max-connections

The maximum number of connections that can exist simultaneously. Before this value is reached, each new proxy request opens a new connection; afterwards, existing connections are reused.

Conflicts with `max-concurrency`; choose one of the two.

### xhttp-opts.reuse-settings.c-max-reuse-times

The maximum number of times a connection can be reused. Once reached, no new proxy requests are assigned to it, and it is disconnected after the last proxy request inside it closes.

### xhttp-opts.reuse-settings.h-max-request-times

The maximum cumulative number of requests a connection can serve. This count is not rigorous, and Golang GET requests retry automatically, so setting it is not recommended.

### xhttp-opts.reuse-settings.h-max-reusable-secs

After a TCP/QUIC connection has lasted this long, no new HTTP requests are assigned to it, and it is disconnected after the last HTTP request inside it closes.

### xhttp-opts.reuse-settings.h-keep-alive-period

The interval in seconds at which keep-alive packets are sent when an H2/H3 connection is idle. Default: `0` (the protocol default interval). It is the only XMUX option that does not accept a range and does accept negative numbers; set `-1` to disable idle keep-alive packets. Leaving it at `0` is recommended.

### xhttp-opts.download-settings

Settings for separating uplink and downlink. The downlink connection uses an independent server and TLS configuration; options left unset inherit the uplink parameters.

Options that can be overridden: `path`, `host`, `headers`, `reuse-settings`, `server`, `port`, `tls`, `alpn`, `servername`, `client-fingerprint`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`, `ech-opts`, `reality-opts`, `shadow-tls-opts`, `jls-opts`.

Their meanings are the same as the node fields of the same name; see [TLS Configuration](./tls.md). Setting `shadow-tls-opts` to an empty mapping disables ShadowTLS for the downlink alone.

