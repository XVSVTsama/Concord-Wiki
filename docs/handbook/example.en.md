---
description: "A complete Concord configuration example: an annotated catalogue of every configuration section and field."
---

# Complete example

An annotated configuration covering the full field catalogue: every section — top level, DNS, TUN, inbounds, outbounds, proxy groups, providers, rules, sniffing, MITM, Mesh and more — is given field by field, with comments stating purpose, values and defaults. Protocol-specific node fields and inbound-type-specific fields are on their own pages; the example provides one generic node for each type.

```yaml
# ===== Top level: ports and inbounds =====
mixed-port: 7890        # HTTP and SOCKS mixed inbound port, default 0 (disabled)
# port: 7891            # HTTP proxy inbound port, default 0
# socks-port: 7892      # SOCKS proxy inbound port, default 0
# redir-port: 7893      # redirect inbound port, default 0
# tproxy-port: 7894     # TProxy inbound port, default 0
allow-lan: false        # Allow LAN devices to access via the proxy ports, default false
bind-address: '*'       # Bind address, default * (all addresses); a single IP may be given
lan-allowed-ips:        # Always checked for proxy-port connections (including loopback when allow-lan: false), default 0.0.0.0/0 and ::/0
  - 0.0.0.0/0
  - ::/0
lan-disallowed-ips: []  # Networks denied connection; the deny list wins, default empty
authentication: []      # Inbound user authentication, each item username:password, default empty
skip-auth-prefixes: []  # Networks that skip authentication; each item must carry a prefix length, default empty

# ===== Top level: operation =====
mode: rule              # rule (rule matching) / global (global proxy) / direct (global direct), default rule
log-level: info         # silent/error/warning/info/debug, default info
ipv6: true              # Accept IPv6 traffic, default true
keep-alive-idle: 0      # Maximum TCP Keep Alive idle seconds, default 0 (treated as 300 seconds)
keep-alive-interval: 0  # Keep Alive packet interval in seconds, default 0 (treated as 75 seconds)
disable-keep-alive: false # Disable Keep Alive, default false; fixed off on Android
find-process-mode: strict # always/strict/off process matching, default strict
unified-delay: false    # Unified delay (counts RTT to remove handshake differences), default false
tcp-concurrent: false   # TCP concurrent connections to all resolved IPs, fastest wins, default false
interface-name: ''      # Outbound interface name, default empty (system chooses)
routing-mark: 0         # Linux outbound routing mark, default 0
global-ua: clash.meta/1.10.0 # User-Agent for downloading external resources, default clash.meta/1.10.0
etag-support: true      # HTTP updates of proxy and rule providers use ETag conditional requests, default true

# ===== External control (API) =====
external-controller: 127.0.0.1:9090 # API listen address, default empty (not listening)
secret: ''              # API access secret (Bearer), default empty
external-controller-cors:
  allow-origins: ['*']  # CORS allowed origins, default ['*']
  allow-private-network: true # Allow private-network origins, default true
# external-ui: ''       # Optional dashboard static directory inside the home directory, default empty (not served)
# external-ui-name: ''  # A relative name checked to stay inside external-ui; does not move the served directory

# ===== Cache =====
profile:
  store-selected: true  # Store proxy-group selections for restoration next time, default true
  store-fake-ip: false  # Store the fake-ip mapping table, default false

# ===== TLS custom CA =====
tls:
  custom-certificates: [] # List of PEM certificate texts merged into outbound TLS trust roots, default empty

# ===== Geo data =====
geo-auto-update: false  # Automatically update Geo data, default false
geo-update-interval: 24 # Update interval (hours), default 24; 0 means no updating
geox-url:               # Geo download URLs, defaults as below
  mmdb: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb
  asn: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb
  geosite: https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat

# ===== Memory watchdog (new in Concord) =====
memory-watchdog: false  # Enable the watchdog, default false
memory-limit: 0         # Fixed memory limit (bytes), default 0 (unset)
memory-safety-margin: 0 # Safety margin (bytes), default 0
memory-report-only: false # Report-only mode, default false

# ===== Experimental =====
experimental:
  dialer-ip4p-convert: false # Restore IP4P addresses before connecting, default false

# ===== hosts: static domain mapping =====
hosts:
  example.com: 127.0.0.1        # A single IP
  '*.example.org': [127.0.0.1]  # Single-level subdomain wildcard; the value may be an IP array
  # '+.example.net': 127.0.0.1  # The domain itself and all subdomains
  # alias.example.com: example.com # Alias; follows queries for the target domain

# ===== DNS =====
dns:
  enable: true          # Enable the built-in DNS, default false; nameserver must not be empty when enabled
  cache-algorithm: lru  # Cache algorithm, lru/arc, default lru
  cache-max-size: 0     # Cache capacity (entries), default 0 (4096)
  prefer-h3: false      # Prefer HTTP/3 for DoH, default false
  listen: ''            # DNS service listen address:port, default empty (not listening)
  listen-routing-mark: 0 # Routing mark for the DNS listen socket, default 0
  ipv6: false           # Resolve IPv6 (AAAA), default false; also requires top-level ipv6
  ipv6-timeout: 100     # Milliseconds to wait for the AAAA result, default 100
  enhanced-mode: fake-ip # normal/fake-ip/redir-host, default redir-host
  fake-ip-range: 198.18.0.1/16 # IPv4 fake-ip range, default 198.18.0.1/16
  # fake-ip-range6: fdfe:dcba:9876::1/64 # IPv6 fake-ip range, default empty
  fake-ip-filter-mode: blacklist # blacklist/whitelist/rule, default blacklist
  fake-ip-filter:       # Domains not assigned a fake-ip
    - '*.lan'
    - '*.local'
  fake-ip-ttl: 1        # fake-ip answer TTL (seconds), default 1
  use-hosts: true       # Answer from the hosts configuration, default true
  use-system-hosts: true # Query the system hosts, default true
  append-system: false  # Append system:// to the end of nameserver, default false
  respect-rules: false  # DNS connections obey routing rules, default false; enabling requires proxy-server-nameserver
  default-nameserver:   # Default DNS for resolving DNS server domains; at least one
    - 223.5.5.5
  nameserver:           # Default resolution servers
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver-policy:    # Per-domain servers; a match uses only that entry
    '+.example.com': https://doh.pub/dns-query
    # 'geosite:cn': [https://doh.pub/dns-query]
    # 'rule-set:cn': [https://doh.pub/dns-query]
  fallback:             # Fallback resolution servers
    - tls://8.8.8.8
  fallback-filter:      # Filtering of fallback results
    geoip: true         # Filter by GeoIP, default false
    geoip-code: CN      # Country code, default empty
    geosite: [gfw]      # Matching geosite entries go to fallback
    ipcidr: [240.0.0.0/4] # Matching networks go to fallback
    domain: ['+.google.com'] # Matching domains go to fallback
  fallback-lazy-query: false # Lazy fallback queries, default false
  proxy-server-nameserver: # Servers for resolving node domains, default empty (follows nameserver)
    - https://doh.pub/dns-query
  proxy-server-nameserver-policy: {} # Per-domain node-domain servers; effective only when the item above is non-empty
  direct-nameserver: [] # Resolution servers for the direct outbound, default empty (follows nameserver)
  direct-nameserver-follow-policy: false # Whether direct follows nameserver-policy, default false
  # Server addresses may carry extra parameters, e.g. https://doh.pub/dns-query#h3=true, #skip-cert-verify=true,
  # #ecs=1.2.3.0/24, #disable-ipv6=true; see the DNS types page

# ===== TUN =====
tun:
  enable: false         # Enable TUN, default false; requires platform permission
  device: ''            # Interface name, default system-assigned; on macOS only utun plus a number
  mtu: 9000             # Maximum transmission unit, default 9000
  auto-route: true      # Automatically set the global route into TUN, default true
  auto-detect-interface: true # Automatically choose the egress interface, default true
  strict-route: false   # Strict routing with auto-route, default false
  dns-hijack: [any:53]  # DNS hijack list, default [0.0.0.0:53]
  route-address: []     # Route only these networks instead of the default route, default empty
  route-exclude-address: [] # Exclude these networks, default empty
  congestion-controller: cubic # cubic/reno/bbr, default cubic
  udp-timeout: 300      # UDP NAT expiry in seconds, default 300
  disable-icmp-forwarding: false # Disable ICMP forwarding, default false
  # include-interface: [eth0]  # Route only these interfaces
  # exclude-interface: [eth1]  # Exclude these interfaces
  # include-uid: [0]           # Route only these users (Linux/Android)
  # exclude-uid: [1000]        # Exclude these users
  # exclude-src-port: [53]     # Exclude by source port
  # exclude-dst-port: [53]     # Exclude by destination port
  auto-redirect: false  # Desktop Linux only; redirect TCP automatically, needs auto-route, default false
  # auto-redirect-input-mark: 8227          # 0x2023, 0 uses the default
  # auto-redirect-output-mark: 8228         # 0x2024, 0 uses the default
  # auto-redirect-iproute2-fallback-rule-index: 32768 # 0 uses the default
  # route-address-set: [cn]                 # ipcidr rule-provider names, nftables mode only
  # route-exclude-address-set: [private]    # Excluded ipcidr rule-provider names
  # gso: false                             # Linux offload is always on; false only logs an info note

# ===== listeners: server inbounds (common fields; type-specific fields are on each type page) =====
listeners: []
# listeners:
#   - name: mixed-in    # Name, must not repeat
#     type: mixed       # http/socks/mixed/ss/vmess/vless/trojan/tuic/hysteria2 etc.
#     listen: 0.0.0.0   # Listen address
#     port: 7895        # Listen port
#     routing-mark: 0   # Routing mark
#     rule: sub-rule-name # Name of the sub-rule set to match against
#     proxy: DIRECT     # Specify the outbound directly, skipping rules

# ss-config: 'ss://aes-128-gcm:pass@0.0.0.0:8388' # Shadowsocks server configuration entry point
# vmess-config: 'vmess://user:00000000-0000-0000-0000-000000000000@0.0.0.0:10086' # VMess server configuration entry point
# tuic-server: {enable: false, listen: 0.0.0.0:10443, token: [token], certificate: '', private-key: ''} # quick TUIC inbound

# ===== tunnels: port forwarding =====
tunnels: []
# tunnels:
#   - network: [tcp, udp] # Forwarded protocols
#     address: 127.0.0.1:8080 # Local listen address
#     target: example.com:80  # Forwarding target
#     proxy: DIRECT       # Forward via this outbound

# ===== Outbound nodes (common fields; protocol-specific fields are on each protocol page) =====
proxies:
  - name: node1          # Name, required, must not repeat
    type: naive         # Protocol type, required
    server: example.com # Server address
    port: 443           # Server port
    username: user      # Username (naive)
    password: pass      # Password (naive)
    sni: example.com    # TLS SNI
    ip-version: dual    # dual/ipv4/ipv6/ipv4-prefer/ipv6-prefer, default dual
    udp: true           # Supports UDP
    interface-name: ''  # Bind the outbound interface, default empty
    routing-mark: 0     # Routing mark, default 0
    tfo: false          # TCP Fast Open, default false
    mptcp: false        # Multipath TCP, default false
    dialer-proxy: ''    # Dial via this outbound (chained proxy), default empty
    smux:               # sing-mux multiplexing
      enabled: false    # Default false
      protocol: h2mux   # h2mux/smux/yamux
      max-connections: 0
      min-streams: 0
      max-streams: 0
      statistic: false
      only-tcp: false
      padding: false
      # brutal-opts: {enabled: false, up: 0, down: 0}

# ===== Proxy providers (subscriptions) =====
proxy-providers:
  subscription:
    type: http          # http/file/inline
    url: https://example.com/sub # Subscription URL (for http)
    path: ./providers/sub.yaml   # Cache path
    interval: 3600      # Update interval (seconds); 0 means no updating
    proxy: DIRECT       # Download via this outbound
    size-limit: 0       # Download size limit (bytes); 0, negative, or unset means 64 MiB
    header: {}          # Custom request headers
    dialer-proxy: ''    # Uniform chained outbound for nodes in the provider
    # age-secret-key: '' # Private key for an age-encrypted subscription
    health-check:
      enable: true      # Health check, default false
      url: https://www.gstatic.com/generate_204 # Speed-test URL
      interval: 300     # Check interval (seconds)
      timeout: 5000     # Timeout (milliseconds)
      lazy: true        # Lazy checking, default true
      expected-status: '*' # Expected status code, default *
    override:
      additional-prefix: '' # Node name prefix
      additional-suffix: '' # Node name suffix
      # proxy-name: [...]   # Node renaming rules
      # Other keys override same-named node fields, e.g. udp: true
    filter: ''          # Keep only nodes whose names match (regular expression)
    exclude-filter: ''  # Exclude nodes whose names match
    exclude-type: ''    # Exclude nodes of these types
    # payload: []       # For type: inline, write the node list directly

# ===== Proxy groups (common fields; type-specific fields are on each group page) =====
proxy-groups:
  - name: Proxy           # Name, required
    type: select        # select/url-test/fallback/load-balance/smart
    proxies: [Auto, node1, DIRECT] # Members: nodes, groups, built-in outbounds
    use: [subscription]          # Include all nodes from a provider
    # use-position: 0   # Insertion position for use members
    url: https://www.gstatic.com/generate_204 # Health-check URL
    interval: 300       # Check interval (seconds)
    lazy: true          # Lazy checking, default true
    empty-fallback: COMPATIBLE # Fallback outbound when the group is empty
    timeout: 5000       # Check timeout (milliseconds), default 5000
    max-failed-times: 5 # Consecutive-failure threshold, default 5
    disable-udp: false  # Disable UDP within the group, default false
    include-all: false  # Include all nodes and providers
    include-all-proxies: false # Include all hand-written nodes
    include-all-providers: false # Include all provider nodes
    filter: ''          # Member name filter (regular expression)
    exclude-filter: ''  # Member name exclusion
    exclude-type: ''    # Member type exclusion
    expected-status: '*' # Expected health-check status code, default *
    hidden: false       # Hide in the dashboard, default false
    icon: ''            # Dashboard icon URL
  - name: Auto
    type: smart         # Introduced in Concord: selects automatically from latency and connection behaviour
    use: [subscription]
    tolerance: 20       # Switching tolerance (milliseconds)
    # policy-priority: 'Hong Kong:1.5;Japan:1.2' # Name pattern:preference factor, separated by ;

# ===== Rule providers =====
rule-providers:
  cn:
    type: http          # http/file/inline
    url: https://example.com/cn.mrs # Provider URL (for http)
    path: ./rules/cn.mrs # Cache path
    interval: 86400     # Update interval (seconds)
    proxy: DIRECT       # Download via this outbound
    behavior: domain    # domain/ipcidr
    format: mrs         # mrs/yaml/text
    size-limit: 0       # Download size limit (bytes); 0, negative, or unset means 64 MiB
    header: {}          # Custom request headers
    # payload: []       # For type: inline, write the entries directly

# ===== Sub-rules =====
sub-rules: {}
# sub-rules:
#   sub-rule-name:
#     - DOMAIN-SUFFIX,example.com,DIRECT
#     - MATCH,Proxy

# ===== Routing rules: top to bottom, first match wins =====
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT
  - RULE-SET,cn,DIRECT
  - MATCH,Proxy

# ===== Domain sniffing =====
sniffer:
  enable: false         # Enable sniffing, default false
  force-dns-mapping: true # Add redir-host traffic to sniffing candidates, default true
  parse-pure-ip: true   # Add pure-IP destinations to sniffing candidates, default true
  override-destination: true # Use the sniffed result as the actual destination, default true
  sniff:                # Sniff by protocol; keys are only HTTP/TLS/QUIC
    HTTP: {ports: [80, 8080-8880], override-destination: true}
    TLS: {ports: [443, 8443]}
    QUIC: {ports: [443, 8443]}
  # sniffing: [HTTP, TLS, QUIC]  # Alternative form when sniff is empty
  # port-whitelist: [80, 443]    # Shared ports for all protocols when sniff is empty
  force-domain: []      # Known domains also enter the forced sniffing flow
  skip-domain: []       # Do not use sniffed results that match
  skip-src-address: []  # Skip these sources
  skip-dst-address: []  # Skip these destinations

# ===== NTP time synchronisation =====
ntp:
  enable: false         # Periodic time synchronisation, default false
  write-to-system: false # Sync the system time (requires administrator; ignored on Android), default false
  server: time.apple.com # NTP server, default time.apple.com
  port: 123             # Port, default 123
  interval: 30          # Interval (minutes), default 30
  dialer-proxy: ''      # Query via this outbound, default empty (direct)

# ===== MITM: HTTPS interception (new in Concord, disabled by default) =====
mitm:
  enable: false         # Enable interception and decryption, default false
  hostname: ['*.example.com'] # Hosts to decrypt; supports wildcards and - exclusion
  hostname-disabled: [] # Entries taken out of hostname
  skip-server-cert-verify: false # Do not verify upstream certificates, default false
  skip-server-cert-verify-hostname: [] # Hosts individually exempt from verification
  client-source-address: [] # Decrypt only for these sources, default all
  auto-quic-block: true # Drop new UDP flows to matching hosts to force fallback to TCP, default true
  url-rewrite: []       # URL rewrite lines; see the rewrite lines page
  header-rewrite: []    # Header rewrite lines
  body-rewrite: []      # Body rewrite lines
  map-local: []         # Local response lines
  request-body-mock: [] # Request-body replacement lines
  script: []            # QuickJS script lines; see the scripts page
  h2: false             # Offer HTTP/2 to clients, default false
  modules: []           # Active modules; see the modules page
  module-policy: {}     # Mapping from module policy names to outbound names
  module-language: ''   # Language for module requirement checks, e.g. zh-Hans
  decrypt-tls: true     # Host-controlled: when false, HTTPS is not decrypted; only plain HTTP is rewritten
  ca-fingerprint: ''    # CA fingerprint verified by the host; empty means unrestricted
  limits:               # Resource limits; a positive number overrides the default
    script-concurrency: 4
    max-body-size: 10485760
    body-buffer: 83886080    # Body buffer limit, default 80 MiB
    script-memory: 503316480 # Script memory limit, default 480 MiB
    capture-entries: 2000
    capture-bytes: 67108864  # Captured body limit, default 64 MiB
    certificate-cache: 1024
    max-sessions: 0     # 0 means unlimited

# ===== Mesh: networking (Concord architecture, disabled by default) =====
mesh:
  tailscale:
    enable: false       # Join the tailnet, default false
    hostname: ''        # Node hostname, default the system hostname
    auth-key: ''        # Login auth key
    control-url: ''     # Self-hosted control service URL, default the Tailscale control service
    state-dir: ''       # State directory, default tailscale under the home directory
    ephemeral: false    # Ephemeral node, default false
    accept-routes: false # Accept subnet routes, default false
    inbound:             # Device loopback ports that tailnet peers may access
      tcp: [8080]
      udp: [41641]
    exit-node: ''       # Exit node IP/name or auto:any, default unused
    exit-node-allow-lan-access: false # Still access the LAN when using an exit node, default false
    dialer-proxy: ''    # Dial the node's own stream connections out via this; the WireGuard UDP socket stays on the device
    interface-name: ''  # Node outbound interface, default follows the top level
    routing-mark: 0     # Node routing mark, default follows the top level
```

## Notes

- Placeholder values include `example.com`, the subscription URL, username and password, and secrets.
- A configuration recipe (`compose`) is a separate file format and cannot be written beside other top-level profile keys; see [Configuration Recipes](../config/compose.md).
