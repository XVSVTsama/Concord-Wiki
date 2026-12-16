# 实验性配置

```{.yaml linenums="1"}
experimental:
  dialer-ip4p-convert: false
```

## dialer-ip4p-convert

类型为布尔，默认 `false`。

启用 [IP4P](https://github.com/heiher/natmap/wiki/faq#域名访问是如何实现的) 地址转换：IP4P 记录把 IPv4 地址与端口编码在 `2001:0::/32` 的 IPv6 地址中（端口为第 10、11 字节，IPv4 地址为第 12 至 15 字节）。开启后，拨号目标为这类地址时，Concord 将其还原为其中编码的 IPv4 地址与端口再连接。
