# DNS Types

The values of `nameserver`, `fallback`, `default-nameserver`, `proxy-server-nameserver`, `direct-nameserver`, and each policy can all use the following syntax; parameters can be appended after the server address with `#`, see [additional parameters](./index.md#additional-params). `default-nameserver` is the exception: the host part of each entry must be a pure IP, or `system`/`system://`.

## UDP

A bare IP, a bare domain, or the `udp://` prefix all mean a UDP query; the default port is 53. A bare domain may carry a port; an IPv6 address with a port must be wrapped in square brackets.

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

Queries over TCP; default port 53.

```{.yaml linenums="1"}
- tcp://8.8.8.8
- tcp://8.8.8.8:5353
```

## DNS over TLS

Uses `tls://` for DNS over TLS queries; default port 853.

```{.yaml linenums="1"}
- tls://1.1.1.1
- tls://dns.example.com:853
```

## DNS over HTTPS

Uses HTTPS queries; default port 443. The path is written as in the URL; when no path is written, `/` is requested.

```{.yaml linenums="1"}
- https://doh.pub/dns-query
```

## DNS over HTTP

Uses plaintext HTTP queries; default port 80. The path is written as in the URL; when no path is written, `/` is requested.

```{.yaml linenums="1"}
- http://dns.example.com/dns-query
```

## DNS over QUIC

Uses `quic://` for DNS over QUIC queries; when no port is specified, it connects to 853.

```{.yaml linenums="1"}
- quic://dns.adguard.com:784
```

## system

Resolve using the operating system's current DNS settings.

On Linux, when systemd-resolved's stub forwards queries to this core's TUN, `system://` instead uses the upstream servers that systemd-resolved lists in `/run/systemd/resolve/resolv.conf`, excluding the TUN's own addresses; this path does not follow systemd-resolved's per-link routing domains or DNS over TLS settings, and the upstream list is updated at the next network change or within at most 5 minutes. When the system DNS consists only of the TUN's own servers, it falls back to `default-nameserver`.

On macOS, `system://` likewise excludes DNS addresses published to the TUN; when the system DNS consists only of the TUN's own servers, it falls back to `default-nameserver`.

```{.yaml linenums="1"}
- system://
- system
```

## dhcp

Resolved through the system DNS; the interface name after `dhcp://` is not bound. When DNS is enabled, loading the configuration produces a corresponding notice.

```{.yaml linenums="1"}
- dhcp://system
- dhcp://en0
```

## rcode

Does not send a query upstream and directly returns the specified response code. As soon as any `rcode://` item appears in the same server list, that response code is used directly without waiting for other servers.

```{.yaml linenums="1"}
- rcode://success            # no error
- rcode://format_error       # format error
- rcode://server_failure     # server failure
- rcode://name_error         # domain does not exist
- rcode://not_implemented    # not implemented
- rcode://refused            # query refused
```
