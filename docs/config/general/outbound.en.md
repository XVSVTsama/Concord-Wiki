# Outbound

## unified-delay

With unified delay enabled, RTT is calculated to eliminate delay differences between node types caused by connection handshakes and the like. Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
unified-delay: true
```

## tcp-concurrent

Enables concurrent TCP connections: all IP addresses returned by DNS resolution are connected to, and the first successful connection is used. Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
tcp-concurrent: true
```

## interface-name {#outbound-interface}

The outbound interface for Concord's traffic. Default empty.

```{.yaml linenums="1"}
interface-name: en0
```

## routing-mark {#routing-mark}

Provides a default traffic mark for outbound connections on Linux. Default `0`.

```{.yaml linenums="1"}
routing-mark: 6666
```


## global-ua

Customizes the UA used when downloading external resources. Default `clash.meta/1.10.0`.

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```
