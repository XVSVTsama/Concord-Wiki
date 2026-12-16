# Experimental settings

```{.yaml linenums="1"}
experimental:
  dialer-ip4p-convert: false
```

## dialer-ip4p-convert

Enables [IP4P](https://github.com/heiher/natmap/wiki/faq#域名访问是如何实现的) address conversion. Default `false`.

Allowed values: `true/false`

IP4P encodes an IPv4 address and port in an IPv6 address in `2001:0::/32`. The port occupies bytes 10 and 11; the IPv4 address occupies bytes 12 to 15.

When enabled, if the dial target is such an address, it is first converted back to the encoded IPv4 address and port, and then connected to.
