# 实验性配置

```{.yaml linenums="1"}
experimental:
  dialer-ip4p-convert: false
```

## dialer-ip4p-convert

是否开启 [IP4P](https://github.com/heiher/natmap/wiki/faq#域名访问是如何实现的) 地址形式转换，默认 `false`。

IP4P 把 IPv4 地址和端口封装在 `2001:0::/32` 的 IPv6 地址中：第 10、11 字节为端口，第 12 至 15 字节为 IPv4 地址。

开启后，拨号目标若是这类地址，会先还原出其中编码的 IPv4 地址与端口，再向该目标发起连接；其他地址不受影响。
