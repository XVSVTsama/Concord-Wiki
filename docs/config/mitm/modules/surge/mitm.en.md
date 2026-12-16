# <span class="concord-new-title">HTTPS decryption</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
SKIP-SERVER-CERT-VERIFY = true
```

`hostname` lists the HTTPS hosts to decrypt, key names are case-insensitive, and an omitted key leaves the corresponding configuration setting unchanged.

## <span class="concord-new-title">hostname</span> {#hostname}

```text
hostname = %APPEND% *.example.com, -ads.example.com
hostname = %INSERT% api.example.com
hostname = %APPEND% cdn?.example.com, api.example.com:8443
```

A host list (host syntax as in the configuration's `hostname`, [MITM](../../index.md#hostname-语法)), entries entering the configuration `mitm.hostname` at the position their leading marker decides, lines with the same marker ordered by module and line order, this key's entries also deciding the host scope of `skip-server-cert-verify`.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
hostname = %INSERT% api.example.com
```

Entries come after the configuration `hostname` and before other modules' appended lines.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
hostname = %APPEND% *.example.com, -ads.example.com
hostname = cdn.example.com
```

`%APPEND%` or unmarked entries come after the configuration `hostname` and all `%INSERT%` lines.

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
hostname-disabled = %INSERT% ads.example.com
hostname-disabled = %APPEND% tracker.example.com
hostname-disabled = cdn.example.com
```

A host list (host syntax as in [`hostname`](#hostname)), entries following the configuration `mitm.hostname-disabled`, the leading marker not changing the position, repeated lines accumulating in line order; an entry identical to one in the final `hostname`, including the `-` exclusion marker and port, no longer takes effect.

## <span class="concord-new-title">h2</span> {#h2}

```text
h2 = true
```

A value of `true` (case-insensitive, the same result whichever module writes `h2 = true`) turns on `mitm.h2` in the merged result and offers HTTP/2 to clients, any other value or omission leaving the configuration `mitm.h2` unchanged; it is independent of `hostname` and neither adds nor removes hosts to decrypt.

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

With a value of `true` (case-insensitive), hosts matched by this module's [`hostname`](#hostname) entries other than exclusion entries and `*` entries skip upstream server certificate verification, those hosts entering the configuration `mitm.skip-server-cert-verify-hostname` after the corresponding configuration list; any other value or omission adds no such hosts, the scope covers only this module's `hostname` entries, and the configuration `mitm.skip-server-cert-verify` itself is unchanged.

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
client-source-address = %INSERT% 192.168.1.0/24
client-source-address = %APPEND% 10.0.0.0/8
client-source-address = 172.16.0.0/12
```

An address/CIDR list (each item an address or CIDR, a `-` prefix meaning exclusion), entries following the configuration `mitm.client-source-address`, the leading marker not changing the position, repeated lines accumulating in line order; when the final list is non-empty, only clients from these sources are decrypted.
