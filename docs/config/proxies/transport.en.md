# Transport Configuration

`vmess`, `vless`, and `trojan` specify the transport to use through the `network` field.

Allowed values are `tcp` (default), `ws`, `httpupgrade`, `http`, `h2`, `grpc`, and `xhttp`; for `trojan`, both `http` and `h2` are handled as `tcp`.

Parameters for each transport are placed under `ws-opts` (shared by `ws` and `httpupgrade`), `http-opts`, `h2-opts`, `grpc-opts`, and `xhttp-opts`, respectively.

For the full description of `xhttp`, see [xhttp](./transport/xhttp.md).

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

Settings used only when `network: http`.

### http-opts.method

HTTP method used for requests; default `GET`.

### http-opts.path

Candidate list of request paths (string array); one is picked at random each time.

### http-opts.headers

Additional HTTP request headers, with each item's value given as a string array.

!!! note
    TLS must also be enabled when using the `h2` transport.

## h2-opts

Settings effective only when `network: h2`.

### h2-opts.host

Host name list (string array). The client picks one at random, and the server validates against it.

### h2-opts.path

HTTP request path; default `/`.

## grpc-opts

Settings effective only when `network: grpc`.

### grpc-opts.grpc-service-name

Specifies the gRPC service name.

### grpc-opts.grpc-user-agent

gRPC User-Agent used when sending requests.

### grpc-opts.ping-interval

gRPC heartbeat packet sending interval; default `0` seconds, meaning heartbeats are disabled.

### grpc-opts.max-connections

Maximum number of connections allowed in the connection pool; default `0`, in which case the number of connections changes dynamically with the peer's stream limit; if set greater than `0`, once the pool reaches that number only existing connections are reused, and `max-streams` no longer participates in the decision.

### grpc-opts.min-streams

Minimum number of multiplexed streams a single connection must accommodate before a new connection is opened. It participates in the decision only when `max-connections` is greater than `0`: when the connection with the least traffic has not reached this value, new streams reuse it.

### grpc-opts.max-streams

Upper limit on multiplexed streams already carried by a single connection before a new connection is opened. It participates in the decision only when `max-connections` is `0`: when the connection with the least traffic reaches this value, a new connection is opened.

## ws-opts

Parameters used by `ws` and `httpupgrade`, effective when `network` is either of the two. `httpupgrade` is equivalent to `ws` with `v2ray-http-upgrade: true` enabled.

### ws-opts.path

Path of the handshake request.

### ws-opts.headers

Request headers attached to the handshake, with header names as keys and strings as values; `Host` determines the host name used during the handshake.

### ws-opts.max-early-data

Send-length threshold for the first Early Data packet; default `0`. When set greater than `0`, the first packet is encoded with URL-safe, unpadded base64 and placed in the request header specified by `early-data-header-name`; if that header name is empty, it is appended directly to the end of the request path.

### ws-opts.early-data-header-name

Name of the request header carrying Early Data. When left empty, the base64 content of Early Data is appended to the request path.

### ws-opts.v2ray-http-upgrade

Uses HTTP Upgrade to complete the handshake instead of the WebSocket upgrade flow; disabled by default.

### ws-opts.v2ray-http-upgrade-fast-open

Enables fast open for HTTP Upgrade, sending data before the handshake finishes; disabled by default.
