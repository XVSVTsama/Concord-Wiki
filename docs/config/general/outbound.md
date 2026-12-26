# 出站

## unified-delay

开启后，URL 测速会在同一条连接上先完成第一次请求，再发送第二次请求，并以第二次请求的耗时作为结果，以减小连接建立与握手过程的影响；默认 `false`。

```{.yaml linenums="1"}
unified-delay: true
```

## tcp-concurrent

设为 `true` 时会并行尝试同一目标解析出的多个 IP 地址，并采用最先连接成功的那个；默认 `false`。

```{.yaml linenums="1"}
tcp-concurrent: true
```

## interface-name {#outbound-interface}

出站连接绑定使用的网络接口名称，默认空，表示不指定。

```{.yaml linenums="1"}
interface-name: en0
```

## routing-mark {#routing-mark}

为 Linux 下的出站连接设置默认路由标记（`SO_MARK`），默认 `0` 表示不设置。

```{.yaml linenums="1"}
routing-mark: 6666
```


## global-ua

下载外部资源时发送的自定义 User-Agent，默认 `clash.meta/1.10.0`；写成空字符串时使用 `clash.meta`。

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```
