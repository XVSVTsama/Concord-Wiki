# <span class="concord-new-title">MITM keys</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm-keys}

### <span class="concord-new-title">Key form</span> {#key-form}

```text
hostname = *.example.com
```

The form is `key = value`. Key names are case-insensitive.

### <span class="concord-new-title">Bare lines or the `[mitm]` section</span> {#bare-or-mitm}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert`, and `skip_src_ip` sit as bare lines or in the `[mitm]` section.

### <span class="concord-new-title">Inside the `[mitm]` section</span> {#in-mitm-section}

The other keys sit in the `[mitm]` section.

### <span class="concord-new-title">An omitted key</span> {#omitted-key}

A key that is omitted leaves the corresponding profile setting unchanged.

## <span class="concord-new-title">`hostname`</span> {#hostname}

```text
hostname = *.example.com, api.example.org, -ads.example.com
hostname = api.example.org:8443
```

### <span class="concord-new-title">Host list</span> {#hostname-list}

The value is a comma-separated host list. Entry syntax is as in the profile's [`hostname`](../../index.md#hostname).

### <span class="concord-new-title">`*` and `?` wildcards</span> {#hostname-wildcard}

```text
hostname = *.example.com
hostname = api?.example.org
```

`*` and `?` are wildcards.

### <span class="concord-new-title">`-` prefix</span> {#hostname-exclude}

```text
hostname = *.example.com, -ads.example.com
```

A `-` prefix excludes the entry.

### <span class="concord-new-title">`:port` suffix</span> {#hostname-port}

```text
hostname = api.example.org:8443
```

A `:port` suffix limits the entry to that port.

### <span class="concord-new-title">Default</span> {#hostname-default}

The default is empty. The snippet adds no hosts to decrypt.

### <span class="concord-new-title">`mitm.hostname`</span> {#hostname-target}

The entries land in `mitm.hostname` and merge with the profile's own entries. HTTPS hosts written here are decrypted.

### <span class="concord-new-title">Merge-position marks</span> {#hostname-marks}

A `%INSERT%` or `%APPEND%` mark at the start of the value decides where the entries sit in the merged list. See the two sections below.

### <span class="concord-new-title">Several lines</span> {#hostname-accumulate}

Entries from several `hostname` lines accumulate in line order.

### <span class="concord-new-title">Exempt host range</span> {#hostname-verify-range}

This key's entries are also the host range that `skip_validating_cert` and `skip-server-cert-verify` exempt from verification.

### <span class="concord-new-title">`%INSERT%`</span> {#insert}

```text
hostname = %INSERT% *.example.com
```

`%INSERT%` entries sit after the profile's `hostname` and before other modules' appended lines.

### <span class="concord-new-title">`%APPEND%`</span> {#append}

```text
hostname = %APPEND% *.example.com
```

`%APPEND%` or unmarked entries sit after the profile's `hostname` and all `%INSERT%` lines.

## <span class="concord-new-title">`skip_validating_cert`</span> {#skip-validating-cert}

```text
skip_validating_cert = true
```

### <span class="concord-new-title">`true`</span> {#skip-validating-cert-true}

`true` is case-insensitive and exempts from verification. Any other value does not.

### <span class="concord-new-title">Default</span> {#skip-validating-cert-default}

Verification stays on by default. Upstream server certificates are verified as the profile's settings say.

### <span class="concord-new-title">Exempt hosts</span> {#skip-validating-cert-hosts}

With `true`, the hosts matched by this snippet's `hostname` entries other than exclusion entries and all-`*` entries land in `mitm.skip-server-cert-verify-hostname`. Those hosts' upstream server certificates are not verified.

### <span class="concord-new-title">An all-`*` entry</span> {#skip-validating-cert-star}

A `*` entry by itself produces no exempt hosts.

### <span class="concord-new-title">The same switch as `skip-server-cert-verify`</span> {#skip-validating-cert-switch}

This is the same switch as `skip-server-cert-verify`. `true` in either key exempts, and another value in the other key does not cancel it.

## <span class="concord-new-title">`skip_src_ip`</span> {#skip-src-ip}

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

### <span class="concord-new-title">IP list</span> {#skip-src-ip-list}

The value is a comma-separated IP list. Empty entries do not count.

### <span class="concord-new-title">Default</span> {#skip-src-ip-default}

The default is empty. No source is excluded by this key.

### <span class="concord-new-title">`mitm.client-source-address`</span> {#skip-src-ip-target}

Each listed address lands in `mitm.client-source-address` as a `-` exclusion entry. It merges with the `client-source-address` key's entries in line order.

### <span class="concord-new-title">Listed sources</span> {#skip-src-ip-sources}

Clients from a listed address are not decrypted. Other sources are judged as under `client-source-address`.

## <span class="concord-new-title">`hostname-disabled`</span> {#hostname-disabled}

```text
[mitm]
hostname-disabled = ads.example.com
```

### <span class="concord-new-title">Host list</span> {#hostname-disabled-list}

The value is a comma-separated host list. Entry syntax is as in `hostname`.

### <span class="concord-new-title">Default</span> {#hostname-disabled-default}

The default is empty. No entry is disabled.

### <span class="concord-new-title">`mitm.hostname-disabled`</span> {#hostname-disabled-target}

The entries land in `mitm.hostname-disabled`, after the profile's corresponding list. A leading `%APPEND%` or `%INSERT%` mark does not change their position.

### <span class="concord-new-title">An identical entry</span> {#hostname-disabled-identical}

```text
hostname = ads.example.com
hostname-disabled = ads.example.com
```

In the merged `hostname`, an entry identical to one here no longer takes effect. Identical includes the `-` exclusion mark and the port.

### <span class="concord-new-title">A merely covered entry</span> {#hostname-disabled-covered}

A `hostname` entry that is only covered by an entry here but written differently still takes effect.

### <span class="concord-new-title">Several lines</span> {#hostname-disabled-accumulate}

Entries from several lines of this key accumulate in line order.

## <span class="concord-new-title">`h2`</span> {#h2}

```text
[mitm]
h2 = true
```

### <span class="concord-new-title">`true`</span> {#h2-true}

`true` is case-insensitive and turns it on. Any other value does not.

### <span class="concord-new-title">Default</span> {#h2-default}

The snippet does not turn it on by default. `mitm.h2` keeps the profile's setting.

### <span class="concord-new-title">`mitm.h2`</span> {#h2-target}

With `true` it lands in `mitm.h2`, and HTTP/2 is offered to clients. HTTP/2 is always offered to servers.

### <span class="concord-new-title">Not turning off the profile's `h2`</span> {#h2-no-off}

This key only decides whether the snippet turns it on. It does not turn off an `h2` the profile already has on.

## <span class="concord-new-title">`skip-server-cert-verify`</span> {#skip-server-cert-verify}

```text
[mitm]
skip-server-cert-verify = true
```

### <span class="concord-new-title">`true`</span> {#skip-server-cert-verify-true}

`true` is case-insensitive and exempts from verification. Any other value does not.

### <span class="concord-new-title">Default</span> {#skip-server-cert-verify-default}

Verification stays on by default. Upstream server certificates are verified as the profile's settings say.

### <span class="concord-new-title">Exempt hosts</span> {#skip-server-cert-verify-hosts}

With `true`, the hosts matched by this snippet's `hostname` entries other than exclusion entries and all-`*` entries land in `mitm.skip-server-cert-verify-hostname`. Those hosts' upstream server certificates are not verified.

### <span class="concord-new-title">The same switch as `skip_validating_cert`</span> {#skip-server-cert-verify-switch}

The same effect and the same switch as `skip_validating_cert`. `true` in either of the two keys exempts; another value in the other does not cancel it.

## <span class="concord-new-title">`client-source-address`</span> {#client-source-address}

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

### <span class="concord-new-title">Source list</span> {#client-source-address-list}

The value is a comma-separated list of source addresses or CIDRs. A `-` prefix excludes.

### <span class="concord-new-title">Default</span> {#client-source-address-default}

The default is empty. Clients from all sources can be decrypted.

### <span class="concord-new-title">`mitm.client-source-address`</span> {#client-source-address-target}

The entries land in `mitm.client-source-address`, after the profile's corresponding list. A leading `%APPEND%` or `%INSERT%` mark does not change their position.

### <span class="concord-new-title">An empty-value line</span> {#client-source-address-empty}

An empty-value line adds no entries.

### <span class="concord-new-title">A non-empty list</span> {#client-source-address-nonempty}

When the list is non-empty, only clients from a matched source are decrypted. Sources matched by a `-` entry are not.

### <span class="concord-new-title">Merging with `skip_src_ip`</span> {#client-source-address-merge}

The addresses in `skip_src_ip` join the same list as exclusion entries. They merge in the order of the lines in the snippet.
