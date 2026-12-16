# Supported types

The values of `nameserver`, `fallback`, `default-nameserver`, `proxy-server-nameserver`, `direct-nameserver`, and each policy can all use the forms below. Parameters can be appended after the address with `#`; see [additional parameters](./index.md#additional-params).

## UDP

A bare IP, a bare domain, or `udp://` all mean a UDP query; the default port is 53. A bare domain may carry a port; an IPv6 address with a port must be wrapped in `[]`.

```{.yaml linenums="1"}
- 223.5.5.5
- dns.example.com
- udp://223.5.5.5
- udp://223.5.5.5:5353
- 2001:4860:4860::8888
- dns.example.com:5353
- udp://[2001:4860:4860::8888]:5353
```

## TCP

Default port 53.

```{.yaml linenums="1"}
- tcp://8.8.8.8
- tcp://8.8.8.8:5353
```

## DNS over TLS

Default port 853.

```{.yaml linenums="1"}
- tls://1.1.1.1
- tls://dns.example.com:853
```

## DNS over HTTPS

Default port 443. The path is written as in the URL; with no path, `/` is requested.
If the address carries a username and password (such as `https://user:pass@host/dns-query`), the username and password are not sent.

```{.yaml linenums="1"}
- https://doh.pub/dns-query
```

## DNS over HTTP

Plaintext HTTP. Default port 80. The path is written as in the URL; with no path, `/` is requested.

```{.yaml linenums="1"}
- http://dns.example.com/dns-query
```

## DNS over QUIC

Default port 853.

```{.yaml linenums="1"}
- quic://dns.adguard.com:784
```

## system

Use the system DNS resolution.

```{.yaml linenums="1"}
- system://
- system
```

## dhcp

Resolved through the system DNS; the interface name after `dhcp://` does not bind an interface.

```{.yaml linenums="1"}
- dhcp://system
- dhcp://en0
```

## rcode

Returns the specified response code directly, without issuing a query. If a list contains any `rcode://`, that response code is returned immediately without waiting for other servers.

```{.yaml linenums="1"}
- rcode://success            # no error
- rcode://format_error       # format error
- rcode://server_failure     # server failure
- rcode://name_error         # domain does not exist
- rcode://not_implemented    # not implemented
- rcode://refused            # query refused
```

## tailscale / easytier

```{.yaml linenums="1"}
- ts://tailscale
- et://easytier
```

This kernel does not support querying DNS through Tailscale/EasyTier nodes; `ts://`, `tailscale://`, `et://`, and `easytier://` entries are skipped with a warning. If a list contains only such entries, queries return REFUSED directly; if `nameserver` contains only such entries, `fallback` is discarded as well.
