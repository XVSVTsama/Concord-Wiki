# MITM keys {#mitm-keys}

A Quantumult X snippet uses a set of keys to configure MITM: the hosts to decrypt, the host disable list, upstream certificate verification, the HTTP/2 switch, and the client sources allowed to decrypt. `hostname`, `skip_validating_cert`, and `skip_src_ip` may be written as bare lines or inside the `[mitm]` section; `hostname-disabled`, `h2`, `skip-server-cert-verify`, and `client-source-address` are read only inside the `[mitm]` section. `skip_dst_ip` is not adopted, and host-managed certificate keys such as `p12` and `passphrase` are ignored.

### Key form {#key-form}

```text
hostname = *.example.com
```

Key-value lines are written as `name = value`; key names are case-insensitive, and whitespace on either side of the equals sign is stripped when read; a line without an equals sign cannot be parsed.

### Bare lines or the `[mitm]` section {#bare-or-mitm}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert`, and `skip_src_ip` are read whether written as bare lines or inside the `[mitm]` section.

### Inside the `[mitm]` section {#in-mitm-section}

`hostname-disabled`, `h2`, `skip-server-cert-verify`, and `client-source-address` take effect only when placed inside the `[mitm]` section; `hostname`, `skip_validating_cert`, and `skip_src_ip` are also valid in that section.

### Omitted keys {#omitted-key}

Keys that do not appear in the snippet do not modify the corresponding profile setting.

## `hostname` {#hostname}

```text
hostname = *.example.com, api.example.org, -ads.example.com
hostname = api.example.org:8443
```

### Host list {#hostname-list}

The value is a comma-separated list of host entries; entry syntax matches the profile's [`hostname`](../../hostname.md#hostname). Host names are compared case-insensitively, and a trailing dot is removed; a single malformed entry is reported and skipped, while the remaining entries still take effect.

### `*` and `?` wildcards {#hostname-wildcard}

```text
hostname = *.example.com
hostname = api?.example.org
```

In an entry, `*` matches zero or more characters and `?` matches one character; wildcards can cross dots, so `*.example.com` can match multi-level subdomains.

### `-` prefix {#hostname-exclude}

```text
hostname = *.example.com, -ads.example.com
```

A `-` prefix before an entry marks it as excluded; a matched host is not decrypted. The list takes the first matching entry in order; a broader entry placed before an exclusion entry matches first.

### `api.example.org:8443` {#hostname-port}

```text
hostname = api.example.org:8443
```

An entry with `:port` applies only to that port, for example decrypting only port 8443 of `api.example.org`. A plain entry without a port usually covers 443 and 80, widened to any port if the server name is read from traffic; an exclusion entry without a port covers all ports.

### Default {#hostname-default}

The default is empty; this snippet adds no hosts to decrypt.

### `mitm.hostname` {#hostname-target}

The entries are merged into `mitm.hostname` and, together with the profile's own entries, decide which HTTPS hosts are decrypted.

### Merge-position marks {#hostname-marks}

The value of a `hostname` line may begin with a `%INSERT%` or `%APPEND%` mark; the mark decides where the entries sit in the merged `hostname` list, as described in the two sections below.

### Accumulation across lines {#hostname-accumulate}

Entries from multiple `hostname` lines accumulate in line order and do not overwrite each other.

### Verification-exempt range {#hostname-verify-range}

When `skip_validating_cert` or `skip-server-cert-verify` is enabled, the non-exclusion entries of this key (except all-`*` entries) also form the host range exempt from upstream certificate verification.

### `%INSERT%` {#insert}

```text
hostname = %INSERT% *.example.com
```

Entries with `%INSERT%` are placed after the profile's own `hostname` and before the appended entries of all modules; multiple insertion lines are ordered by module and line.

### `%APPEND%` {#append}

```text
hostname = %APPEND% *.example.com
```

Entries with `%APPEND%` and entries without a mark both sit after the profile's `hostname` and all `%INSERT%` lines, appended in module and line order.

## `skip_validating_cert` {#skip-validating-cert}

```text
skip_validating_cert = true
```

### `true` {#skip-validating-cert-true}

Only `true` (case-insensitive) enables verification exemption; other values do not enable it.

### Default {#skip-validating-cert-default}

Not enabled by default; upstream server certificates are verified according to the profile's original setting.

### Exempt hosts {#skip-validating-cert-hosts}

When `true` is written, host entries in this snippet's `hostname` other than exclusion entries and all-`*` entries enter `mitm.skip-server-cert-verify-hostname`; upstream server certificates for these hosts are no longer verified.

### An all-`*` entry {#skip-validating-cert-star}

An all-`*` entry itself produces no exempt hosts; other named entries alongside it still take effect individually under the rules above.

### The same switch as `skip-server-cert-verify` {#skip-validating-cert-switch}

It is the same switch as `skip-server-cert-verify`: `true` in either key authorizes exemption according to this snippet's `hostname`, and another value in the other key does not cancel it.

## `skip_src_ip` {#skip-src-ip}

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

### IP list {#skip-src-ip-list}

The value is a comma-separated list of source addresses or CIDRs; empty entries do not count.

### Default {#skip-src-ip-default}

The default is empty; no clients are excluded by source.

### `mitm.client-source-address` {#skip-src-ip-target}

Each listed address enters `mitm.client-source-address` as a `-` exclusion entry and merges with entries written in `client-source-address` in line order.

### Listed sources {#skip-src-ip-sources}

Clients whose source is a listed address are not decrypted; how other sources are judged is the same as for `client-source-address`.

## `hostname-disabled` {#hostname-disabled}

```text
[mitm]
hostname-disabled = ads.example.com
```

### Host list {#hostname-disabled-list}

Entry syntax is the same as `hostname`, including wildcards, the `-` prefix, and ports.

### Default {#hostname-disabled-default}

The default is empty; no host entries are disabled.

### `mitm.hostname-disabled` {#hostname-disabled-target}

Entries enter `mitm.hostname-disabled`, after the profile's corresponding list; a leading `%INSERT%` or `%APPEND%` mark does not change their position.

### An identical entry {#hostname-disabled-identical}

```text
hostname = ads.example.com
hostname-disabled = ads.example.com
```

In the merged `hostname` list, entries exactly identical to entries of this key no longer take effect; "identical" includes the `-` exclusion mark and the port.

### A merely covered entry {#hostname-disabled-covered}

A `hostname` entry that is only covered by an entry of this key and written differently still takes effect; only entries written exactly the same are removed.

### Accumulation across lines {#hostname-disabled-accumulate}

When this key is written on several lines, the entries listed on each line accumulate in order.

## `h2` {#h2}

```text
[mitm]
h2 = true
```

### `true` {#h2-true}

Only `true` (case-insensitive) turns on this switch; other values have no effect.

### Default {#h2-default}

When this key is not written, this snippet does not turn on HTTP/2, and `mitm.h2` keeps the profile's original setting.

### `mitm.h2` {#h2-target}

Writing `true` turns on `mitm.h2`, and MITM offers HTTP/2 to clients; connections to upstream are unaffected by this switch, and both HTTP/1.1 and HTTP/2 are offered by default.

### Does not turn off the profile's `h2` {#h2-no-off}

This key can only turn the switch on: an `h2` already enabled in the profile is not turned off because the snippet omits this key or writes another value.

## `skip-server-cert-verify` {#skip-server-cert-verify}

```text
[mitm]
skip-server-cert-verify = true
```

### `true` {#skip-server-cert-verify-true}

Only `true` (case-insensitive) takes effect; other values do not enable it.

### Default {#skip-server-cert-verify-default}

Not enabled by default; upstream server certificates are verified according to the profile's original setting.

### Exempt hosts {#skip-server-cert-verify-hosts}

When `true` is written, hosts matched by entries in this snippet's `hostname` other than exclusion entries and all-`*` entries enter `mitm.skip-server-cert-verify-hostname`; upstream certificates for these hosts are not verified.

### The same switch as `skip_validating_cert` {#skip-server-cert-verify-switch}

It has the same effect as `skip_validating_cert` and shares the same switch: if either key is `true`, it takes effect, and another value in the other key does not cancel it.

## `client-source-address` {#client-source-address}

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

### Source list {#client-source-address-list}

The value is a comma-separated list of source addresses or CIDRs; a `-` prefix before an entry excludes it; a leading `%INSERT%` or `%APPEND%` mark is stripped.

### Default {#client-source-address-default}

The default is empty; clients from all sources can be decrypted.

### `mitm.client-source-address` {#client-source-address-target}

Entries enter `mitm.client-source-address`, after the profile's corresponding list; a leading `%INSERT%` or `%APPEND%` mark does not change their position.

### An empty-value line {#client-source-address-empty}

A `client-source-address` line with an empty value adds no entries.

### A non-empty list {#client-source-address-nonempty}

As long as the merged list contains a plain entry without `-`, only sources covered by those entries and not excluded by `-` entries are decrypted; if there is no plain entry, all sources except those matched by `-` entries can be decrypted.

### Merging with `skip_src_ip` {#client-source-address-merge}

Addresses listed in `skip_src_ip` join the same `mitm.client-source-address` list as `-` entries and, together with entries written here, take effect in snippet line order; `-` exclusions always take precedence.
