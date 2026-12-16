# <span class="concord-new-title">HTTPS decryption</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

`hostname` names the HTTPS hosts to decrypt. Omitting a key
leaves the corresponding configuration setting unchanged.
Key names are case-insensitive.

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

A host list with the host syntax of the configuration's
`hostname` ([MITM](../../index.md#hostname-语法)), including
`*` and `?` wildcards, `-` exclusions, and `:port` suffixes.
The entries enter the configuration's `mitm.hostname`,
their position decided by the marker at the start of the
value. Lines with the same marker keep module order and
then line order. Omitting the key leaves the
configuration's `mitm.hostname` unchanged. This key's
entries also decide the range of hosts
`skip-server-cert-verify` applies to.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[MITM]
hostname = %INSERT% api.example.com
```

The entries go after the configuration `hostname`, before
other modules' appended lines.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = cdn.example.com
```

Entries with `%APPEND%` or no marker go after the
configuration `hostname` and all `%INSERT%` lines.

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
[MITM]
hostname-disabled = ads.example.com
hostname-disabled = %APPEND% tracker.example.com
```

A host list with the host syntax of [`hostname`](#hostname).
The entries follow the configuration's
`mitm.hostname-disabled`; a leading `%INSERT%` or `%APPEND%`
does not change the position, and entries from multiple
lines accumulate in line order. An entry identical to one in
the final `hostname`, including its `-` exclusion marker and
port, no longer takes effect. Omitting the key leaves the
configuration's `mitm.hostname-disabled` unchanged.

## <span class="concord-new-title">h2</span> {#h2}

```text
[MITM]
h2 = true
```

With the value `true` (case-insensitive), the merged
`mitm.h2` is on and HTTP/2 is offered to clients; the result
is the same when any module writes `h2 = true`. With any
other value, or with the key omitted, the configuration's
`mitm.h2` is unchanged. `h2` is independent of `hostname`:
this key neither adds nor removes hosts to decrypt.

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

With the value `true` (case-insensitive), upstream server
certificates are not verified for hosts matched by this
module's [`hostname`](#hostname) entries other than exclusion
entries and `*` entries; those hosts enter the
configuration's `mitm.skip-server-cert-verify-hostname`,
following the corresponding configuration list. With any
other value, or with the key omitted, no hosts are added and
the corresponding configuration list is unchanged. The range
of this key reaches only this module's `hostname` entries;
it does not change the configuration's
`mitm.skip-server-cert-verify` itself.

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
[MITM]
client-source-address = 192.168.1.0/24, -192.168.1.10
client-source-address = %APPEND% 10.0.0.0/8
```

An address/CIDR list; each entry is an address or a CIDR,
and a `-` prefix excludes. The entries follow the
configuration's `mitm.client-source-address`; a leading
`%INSERT%` or `%APPEND%` does not change the position, and
entries from multiple lines accumulate in line order. When
the final list is non-empty, decryption is only for clients
from these sources. Omitting the key leaves the
configuration's `mitm.client-source-address` unchanged.
