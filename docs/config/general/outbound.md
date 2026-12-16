# 出站

## unified-delay

开启统一延迟时，会计算 RTT，以消除连接握手等带来的不同类型节点的延迟差异，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
unified-delay: true
```

## tcp-concurrent

启用 TCP 并发连接，将会使用 DNS 解析出的所有 IP 地址进行连接，使用第一个成功的连接，默认 `false`。

可选值 `true/false`

```{.yaml linenums="1"}
tcp-concurrent: true
```

## interface-name {#outbound-interface}

Concord 的流量出站接口，默认空。

```{.yaml linenums="1"}
interface-name: en0
```

## routing-mark {#routing-mark}

为 Linux 下的出站连接提供默认流量标记，默认 `0`。

```{.yaml linenums="1"}
routing-mark: 6666
```


## global-ua

自定义外部资源下载时使用的 UA，默认为 `clash.meta/1.10.0`。

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```
