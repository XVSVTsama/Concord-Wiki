# Domain sniffing

```{.yaml linenums="1"}
sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  force-domain:
    - +.v2ex.com
  skip-domain:
    - Mijia Cloud
  skip-src-address:
    - 192.168.0.3/32
  skip-dst-address:
    - 192.168.0.3/32
```

## enable

Whether to enable domain sniffing; disabled by default.

## force-dns-mapping

Controls whether connections in `redir-host` mode are added to the regular sniffing candidates; enabled by default. Even when enabled, whether sniffing actually runs is still limited by protocol, port, skipped addresses, and the failure cache.

## parse-pure-ip

Controls whether connections with a pure-IP destination and no domain yet are added to the regular sniffing candidates; enabled by default. Whether sniffing actually runs is still limited by protocol, port, skipped addresses, and the failure cache.

## override-destination

Whether the sniffed domain is used to replace the actual destination; default `true`; when set to `false`, it is used only for rule matching and the connection still accesses the original destination.

## sniff

Configures sniffing behavior per protocol; protocol names can be `HTTP`, `TLS`, or `QUIC`, case-insensitive.

- `ports`: port list supporting single ports and port ranges (for example `8080-8880`); when omitted or empty, the protocol's default port is used (80 for HTTP, 443 for TLS/QUIC).
- `override-destination`: overrides the global `override-destination`; when omitted, inherits the global value.

A protocol entry itself may be empty; in that case the protocol's default port is used and the global `override-destination` is inherited.

## sniffing

An alternative protocol syntax that takes effect only when `sniff` is empty: `sniffing` lists the protocols, and every protocol's `override-destination` uses the global value.

## port-whitelist

Port list shared by all protocols (supporting single ports and port ranges); when omitted or empty, each protocol uses its own default port. This item takes effect only when `sniff` is empty.

```{.yaml linenums="1"}
sniffer:
  enable: true
  sniffing: [HTTP, TLS, QUIC]
  port-whitelist: [80, 443, 8443]
```

## force-domain

List of domains to sniff forcibly. Even when a connection already carries a domain, matching this list still enters the sniffing flow; whether it runs remains limited by protocol, port, and skipped addresses. The sniffing failure cache does not block forced sniffing, but if the sniffed result matches `skip-domain`, the result is not adopted.

Domain wildcards are supported: `*.example.com` matches one level of subdomain, `+.example.com` matches the domain itself and all subdomains, `.example.com` matches all subdomains, and `*` can also appear in the middle. `geosite:<set-name>` and `rule-set:<rule-set-name>` can also be written, and multiple names can be separated by commas.

## skip-domain

When the sniffed result matches a domain listed here, that result is not adopted.

## skip-src-address

Source IP settings for skipped sniffing. Each entry can be an IP, a CIDR, `geoip:<country-code>` (`geoip:lan` means LAN addresses), or `rule-set:<IP rule-set-name>`; multiple names can be separated by commas.

## skip-dst-address

Destination IP settings for skipped sniffing; the supported syntax is the same as `skip-src-address`.
