# <span class="concord-new-title">HTTPS decryption</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

`hostname` names the HTTPS hosts to decrypt.

Omitting a key leaves the corresponding configuration setting unchanged. Key names are case-insensitive.

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
SKIP-SERVER-CERT-VERIFY = true
```

## <span class="concord-new-title">hostname</span> {#hostname}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = %INSERT% api.example.com
hostname = %APPEND% cdn?.example.com, api.example.com:8443
```

A host list with the host syntax of the configuration's `hostname` ([MITM](../../index.md#hostname-语法)).

The host syntax includes `*` and `?` wildcards, `-` exclusions, and `:port` suffixes.

### <span class="concord-new-title">Landing place and order</span>

The entries enter the configuration's `mitm.hostname`, their position decided by the marker at the start of the value.

Lines with the same marker keep module order and then line order.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves the configuration's `mitm.hostname` unchanged.

### <span class="concord-new-title">Range of `skip-server-cert-verify`</span>

This key's entries also decide the range of hosts `skip-server-cert-verify` applies to.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[MITM]
hostname = %INSERT% api.example.com
```

The entries go after the configuration `hostname`, before other modules' appended lines.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = cdn.example.com
```

Entries with `%APPEND%` or no marker go after the configuration `hostname` and all `%INSERT%` lines.

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
[MITM]
hostname-disabled = ads.example.com
hostname-disabled = %APPEND% tracker.example.com
```

A host list with the host syntax of [`hostname`](#hostname).

### <span class="concord-new-title">Position and multiple lines</span>

```text
[MITM]
hostname-disabled = %INSERT% ads.example.com
hostname-disabled = %APPEND% tracker.example.com
hostname-disabled = cdn.example.com
```

The entries follow the configuration's `mitm.hostname-disabled`.

A leading `%INSERT%` or `%APPEND%` does not change the position.

Entries from multiple lines accumulate in line order.

### <span class="concord-new-title">Entry identical to one in the final `hostname`</span>

An entry identical to one in the final `hostname`, including its `-` exclusion marker and port, no longer takes effect.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves the configuration's `mitm.hostname-disabled` unchanged.

## <span class="concord-new-title">h2</span> {#h2}

```text
[MITM]
h2 = true
```

### <span class="concord-new-title">`h2 = true`</span>

With the value `true` (case-insensitive), the merged `mitm.h2` is on.

HTTP/2 is then offered to clients.

The result is the same when any module writes `h2 = true`.

### <span class="concord-new-title">Other values and omission</span>

With any other value, or with the key omitted, the configuration's `mitm.h2` is unchanged.

### <span class="concord-new-title">With `hostname`</span>

`h2` is independent of `hostname`.

This key neither adds nor removes hosts to decrypt.

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

### <span class="concord-new-title">`skip-server-cert-verify = true`</span>

With the value `true` (case-insensitive), the hosts in range are those matched by this module's [`hostname`](#hostname) entries other than exclusion entries and `*` entries.

Upstream server certificates are not verified for those hosts.

Those hosts enter the configuration's `mitm.skip-server-cert-verify-hostname`, following the corresponding configuration list.

### <span class="concord-new-title">Other values and omission</span>

With any other value, or with the key omitted, no hosts are added.

The corresponding configuration list is unchanged.

### <span class="concord-new-title">Scope</span>

The range of this key reaches only this module's `hostname` entries.

It does not change the configuration's `mitm.skip-server-cert-verify` itself.

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
[MITM]
client-source-address = 192.168.1.0/24, -192.168.1.10
client-source-address = %APPEND% 10.0.0.0/8
```

An address/CIDR list; each entry is an address or a CIDR, and a `-` prefix excludes.

### <span class="concord-new-title">Position and multiple lines</span>

```text
[MITM]
client-source-address = %INSERT% 192.168.1.0/24
client-source-address = %APPEND% 10.0.0.0/8
client-source-address = 172.16.0.0/12
```

The entries follow the configuration's `mitm.client-source-address`.

A leading `%INSERT%` or `%APPEND%` does not change the position.

Entries from multiple lines accumulate in line order.

### <span class="concord-new-title">Final list non-empty</span>

When the final list is non-empty, decryption is only for clients from these sources.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves the configuration's `mitm.client-source-address` unchanged.
