---
description: "Concord MITM: hostname, hostname-disabled, skip-server-cert-verify, skip-server-cert-verify-hostname, client-source-address, auto-quic-block, and h2."
---

# hostname

## hostname {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "-ads.example.com"
    - "*.example.com"
```

The list of server names to decrypt, empty by default; unlisted HTTPS connections are not decrypted. Matching proceeds in entry order, and the first matching entry wins, so an exclusion entry placed after a broader entry may not take effect in time. When matching by target address, bare include entries cover ports 80 and 443; when TCP/TLS interception matches a sniffed hostname or the ClientHello SNI, bare entries can match any port.

### `*.example.com, api.example.com` {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

Hostnames are case-insensitive, and a line may also contain multiple entries separated by commas. A token entry beginning with `<` describes only a host category and cannot take a port.

#### - {#hostname-exclude}

```yaml
- "-ads.example.com"
```

A leading `-` on an entry excludes matching hosts from decryption.

#### :8443 {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

Append `:port` after the hostname to make the entry effective only for that port; IPv6 addresses must be wrapped in square brackets.

#### &lt;ip-address&gt; {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` matches servers connected to directly by IP address whose TLS handshake carries no server name; adding `-` excludes such connections.

#### &lt;ipv4-address&gt; {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` matches only servers connected to directly by IPv4 address with no SNI name; adding `-` excludes them.

#### &lt;ipv6-address&gt; {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` matches only servers connected to directly by IPv6 address with no SNI name; adding `-` excludes them.

#### &lt;simple-hostname&gt; {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` matches a simple hostname without a dot (not an IP address and not a hostname with a domain); adding `-` excludes it.

#### api.example.com. {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

A trailing root dot is stripped when the entry is parsed, so the two spellings match identically.

#### fd7a::1 {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

A bare IPv6 address has no port restriction and applies to all ports; the bracketed form above is used to limit the port.

## hostname-disabled {#hostname-disabled}

The list of entries to remove from `hostname`, empty by default.

### Entries identical to hostname {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

Any entry written in exactly the same form in `hostname` (including entries merged in from modules) is removed and no longer participates in matching; “identical” here compares the `-` exclusion marker, the host spelling, and the port restriction together.

### Entries written differently {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

If a `hostname` entry is only covered in matching scope while its written form differs, it is not removed and continues to work as usual.

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

Whether to skip upstream server certificate verification. A boolean, default `false`; when enabled, the peer certificate is no longer verified when connecting to upstream over TLS.

## skip-server-cert-verify-hostname {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

Hostnames individually exempted from upstream certificate verification, empty by default, written in the same syntax as `hostname`. Only when `skip-server-cert-verify` is `false` does this list decide which hosts are not verified.

## client-source-address {#client-source-address}

The list of client sources allowed to decrypt, empty by default.

### Empty list {#client-source-address-empty}

```yaml
client-source-address: []
```

When left empty, the scope is all clients.

### Source addresses and CIDRs {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

Once specified, only matching source IPs or CIDRs are decrypted; adding `-` before an address excludes it, and exclusions take precedence over inclusions.

### TUN source {#client-source-address-tun}

With a TUN inbound, connections made by local applications have the TUN address as their source; if only other client addresses are listed here, local traffic itself is not decrypted.

## auto-quic-block {#auto-quic-block}

```yaml
auto-quic-block: true
```

A boolean, default `true`; prevents matched hosts from bypassing decryption via QUIC over UDP.

### true {#auto-quic-block-true}

When TLS decryption is available and the source satisfies `client-source-address`, new UDP flows whose target host and port match `hostname` are dropped, prompting the client to fall back to decryptable TCP/TLS. The decision is made after QUIC sniffing finishes: it uses the sniffed hostname when one is read and otherwise the target address, together with the destination port. It does not require the flow to be QUIC; any new UDP flow matching the target is dropped.

### hostname entries without a port {#auto-quic-block-no-port}

The `auto-quic-block` check uses ordinary `hostname` matching and does not widen bare entries to other ports for sniffed names, so bare include entries cover only ports 80 and 443.

## h2 {#h2}

```yaml
h2: true
```

Whether to offer HTTP/2 to clients, a boolean, default `false`. When enabled, client-side TLS can negotiate `h2`; connections to upstream servers usually offer HTTP/2 as well, and only requests that need an HTTP upgrade use HTTP/1.1.
