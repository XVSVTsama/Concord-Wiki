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

Whether to enable the sniffer. Disabled by default.

## force-dns-mapping

Forces sniffing of traffic identified as `redir-host`. Enabled by default.

## parse-pure-ip

Forces sniffing of all traffic whose domain is not yet known (pure IP targets). Enabled by default.

## override-destination

Whether to use the sniffed result as the actual destination. Default `true`; when `false`, it is used only for rule matching and the connection still goes to the original target.

## sniff

Settings for the protocols to sniff. Only `HTTP`/`TLS`/`QUIC` are supported (case-insensitive).

- `ports`: list of ports; single ports and port ranges (such as `8080-8880`) are supported. If omitted or empty, the protocol's default port is used (80 for HTTP, 443 for TLS/QUIC)
- `override-destination`: overrides the global `override-destination` setting; if omitted, the global value is inherited

A protocol entry may be empty, in which case the default port and the global `override-destination` are used.

## sniffing / port-whitelist

An alternative way to write protocols and ports, effective only when `sniff` is empty. `sniffing` lists the protocols; `port-whitelist` is a port list shared by all protocols (single ports and port ranges are supported). If omitted or empty, each protocol's default port is used. Every protocol's `override-destination` takes the global value.

```{.yaml linenums="1"}
sniffer:
  enable: true
  sniffing: [HTTP, TLS, QUIC]
  port-whitelist: [80, 443, 8443]
```

## force-domain

List of domains to sniff forcibly; sniffing also happens when a known domain matches.

Domain wildcards are used: `*.example.com` matches one level of subdomain, `+.example.com` matches the domain itself and all subdomains, `.example.com` matches all subdomains, and `*` can also appear in a middle level. Domain sets can also be included as `geosite:<set-name>` and `rule-set:<rule-provider-name>`; multiple set names can be separated by commas.

## skip-domain

List of domains to skip sniffing for, written the same way as `force-domain`; if the sniffed result matches, the result is not used.

## skip-src-address

List of source IP ranges to skip sniffing for. Each entry is an IP, a CIDR, or `geoip:<country-code>` (`geoip:lan` means LAN addresses) or `rule-set:<IP rule-provider name>`; multiple names can be separated by commas.

## skip-dst-address

List of destination IP ranges to skip sniffing for, written the same way as `skip-src-address`.
