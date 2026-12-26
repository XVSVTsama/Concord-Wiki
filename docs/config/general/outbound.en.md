# Outbound

## unified-delay

When enabled, URL latency testing completes a first request on the same connection, then sends a second request and uses the second request's duration as the result, reducing the impact of connection establishment and handshakes; default `false`.

```{.yaml linenums="1"}
unified-delay: true
```

## tcp-concurrent

When set to `true`, it tries multiple IP addresses resolved for the same target in parallel and uses the first one that connects successfully; default `false`.

```{.yaml linenums="1"}
tcp-concurrent: true
```

## interface-name {#outbound-interface}

Name of the network interface bound by outbound connections; default empty, meaning unspecified.

```{.yaml linenums="1"}
interface-name: en0
```

## routing-mark {#routing-mark}

Sets the default routing mark (`SO_MARK`) for outbound connections on Linux; default `0` means not set.

```{.yaml linenums="1"}
routing-mark: 6666
```


## global-ua

Custom User-Agent sent when downloading external resources; default `clash.meta/1.10.0`; when written as an empty string, `clash.meta` is used.

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```
