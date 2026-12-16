---
description: "Concord MITM: hostname, hostname-disabled, skip-server-cert-verify, skip-server-cert-verify-hostname, client-source-address, auto-quic-block, and h2."
---

# <span class="concord-new-title">hostname / hostname-disabled / skip-server-cert-verify / skip-server-cert-verify-hostname / client-source-address / auto-quic-block / h2</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">hostname</span> {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

The list of hosts to decrypt, empty by default. HTTPS hosts not written here are not decrypted.

### <span class="concord-new-field">`*.example.com, api.example.com`</span> {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

Entries differing only in case are equivalent. Token entries carry no port.

#### <span class="concord-new-field">-</span> {#hostname-exclude}

```yaml
- "-ads.example.com"
```

Exclusion.

#### <span class="concord-new-field">:8443</span> {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

Restricts the entry to that port.

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` means servers connected to directly by IP address, with no SNI name.

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` means servers connected to directly by IPv4 address, with no SNI name.

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` means servers connected to directly by IPv6 address, with no SNI name.

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` means a name without a dot.

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

Equivalent to no trailing `.`.

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

Does not restrict the port.

## <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

A list, empty by default.

### <span class="concord-new-field">Entries identical to hostname</span> {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

Entries identical to an entry in `hostname` no longer take effect. Identity includes the `-` exclusion marker and port.

### <span class="concord-new-field">Entries written differently</span> {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

`hostname` entries that differ in writing and are only covered by an entry here still take effect.

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

A boolean, `true/false`, default `false`. When on, upstream server certificates are not verified.

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

A list, empty by default. When `skip-server-cert-verify` is off, this lists hosts individually exempted from verification.

## <span class="concord-new-field">client-source-address</span> {#client-source-address}

A list, empty by default.

### <span class="concord-new-field">Empty list</span> {#client-source-address-empty}

```yaml
client-source-address: []
```

An empty list means all clients.

### <span class="concord-new-field">Source addresses and CIDRs</span> {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

Once filled in, only clients from these source addresses or CIDRs are decrypted for.

### <span class="concord-new-field">TUN source</span> {#client-source-address-tun}

Under TUN, local applications have the TUN address as their source. When only other clients are listed, local traffic is not decrypted.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

```yaml
auto-quic-block: true
```

A boolean, default `true`.

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

When TLS can be decrypted and the source satisfies `client-source-address`, all new UDP flows to the hosts and ports matched by `hostname` are dropped. Whether or not the payload is QUIC, clients then use decryptable TCP/TLS.

### <span class="concord-new-field">hostname entries without a port</span> {#auto-quic-block-no-port}

`hostname` entries without a port cover only ports 80 and 443.

## <span class="concord-new-field">h2</span> {#h2}

```yaml
h2: true
```

A boolean, `true/false`, default `false`. When on, HTTP/2 is offered to clients; it is always offered to servers.
