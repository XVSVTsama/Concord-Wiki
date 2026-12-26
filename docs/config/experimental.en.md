# Experimental settings

```{.yaml linenums="1"}
experimental:
  dialer-ip4p-convert: false
```

## dialer-ip4p-convert

Whether to enable [IP4P](https://github.com/heiher/natmap/wiki/faq#域名访问是如何实现的) address format conversion; default `false`.

IP4P encapsulates an IPv4 address and port in an IPv6 address within `2001:0::/32`: bytes 10 and 11 hold the port, and bytes 12 to 15 hold the IPv4 address.

When enabled, if a dial target is such an address, the IPv4 address and port encoded in it are first restored, and then a connection is made to that target; other addresses are unaffected.
