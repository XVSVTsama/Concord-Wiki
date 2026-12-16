# Transport Layer Configuration

The `network` field of `vmess`, `vless`, and `trojan` selects the transport layer.

Possible values: `tcp` (default)/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`. For `trojan`, `http`/`h2` are treated as `tcp`.

Options go in `ws-opts` (shared by `ws` and `httpupgrade`), `http-opts`, `h2-opts`, `grpc-opts`, and `xhttp-opts` respectively.

For xhttp, see [xhttp](./transport/xhttp.md).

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

`http` transport layer settings; effective only when the transport layer is `http`.

### http-opts.method

The HTTP request method. Default: `GET`.

### http-opts.path

The list of HTTP request paths (an array of strings); one is chosen at random.

### http-opts.headers

HTTP request headers; values are arrays of strings.

!!! note
    The `h2` transport layer requires TLS to be enabled.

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

The maximum number of connections. Default: `0`. At `0`, the connection count grows and shrinks dynamically with the peer's stream limit; above `0`, existing connections are reused once the pool reaches that count, and `max-streams` takes no part in the decision.

### grpc-opts.min-streams

The minimum number of multiplexed streams in a connection before a new connection is opened. Takes part only when `max-connections` is above `0`: the least-loaded connection is reused while its stream count is below this value.

### grpc-opts.max-streams

The maximum number of multiplexed streams in a connection before a new connection is opened. Takes part only when `max-connections` is `0`: a new connection is opened once the least-loaded connection's stream count reaches this value.

## ws-opts

`ws`/`httpupgrade` transport layer settings; effective when `network` is `ws` or `httpupgrade`. `httpupgrade` is equivalent to `ws` plus `v2ray-http-upgrade: true`.

### ws-opts.path

The request path.

### ws-opts.headers

Request headers; keys are header names and values are strings. The `Host` header determines the handshake host name.

### ws-opts.max-early-data

The Early Data first-packet length threshold. Default: `0`. When greater than `0`, the first packet's data is carried as base64 (URL-safe, unpadded) in the header specified by `early-data-header-name`; when that header is empty, it is appended directly to the end of the request path.

### ws-opts.early-data-header-name

The name of the request header carrying Early Data; when empty, the Early Data base64 is appended to the end of the request path.

### ws-opts.v2ray-http-upgrade

Uses an HTTP Upgrade handshake instead of a WebSocket upgrade. Disabled by default.

### ws-opts.v2ray-http-upgrade-fast-open

Enables fast open for HTTP Upgrade, sending data before the handshake completes. Disabled by default.
