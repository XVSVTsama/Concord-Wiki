# <span class="concord-new-title">MITM keys</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm-keys}

Key names are case-insensitive, in `key = value` form. `hostname`,
`skip_validating_cert`, and `skip_src_ip` sit as bare lines or in
the `[mitm]` section; the other keys sit in the `[mitm]` section.
A key that is omitted leaves the corresponding profile setting
unchanged.

| Key | Position | Values | Default |
|---|---|---|---|
| `hostname` | Bare line, `[mitm]` | Comma-separated host list | Empty |
| `skip_validating_cert` | Bare line, `[mitm]` | `true` / other | Verify |
| `skip_src_ip` | Bare line, `[mitm]` | Comma-separated IP list | Empty |
| `hostname-disabled` | `[mitm]` | Comma-separated host list | Empty |
| `h2` | `[mitm]` | `true` / other | Off |
| `skip-server-cert-verify` | `[mitm]` | `true` / other | Verify |
| `client-source-address` | `[mitm]` | Comma-separated source list | Empty (all) |

## <span class="concord-new-title">Hosts to decrypt (hostname)</span> {#hostname}

Values: a comma-separated host list. Entry syntax is as in the profile's [`hostname`](../../index.md#hostname): `*` and `?` wildcards, a `-` prefix to exclude, a `:port` suffix to limit the entry to that port. Default: empty; the snippet adds no hosts to decrypt.

```text
hostname = *.example.com, api.example.org, -ads.example.com
```

The entries land in `mitm.hostname` and merge with the profile's
own entries; HTTPS hosts written here are decrypted. A mark at
the start of the value decides where the entries sit in the
merged list: `%INSERT%` entries sit after the profile's
`hostname` and before other modules' appended lines; `%APPEND%`
or unmarked entries sit after the profile's `hostname` and all
`%INSERT%` lines. Entries from several `hostname` lines
accumulate in line order. This key's entries are also the host
range that `skip_validating_cert` and
`skip-server-cert-verify` exempt from verification.

## <span class="concord-new-title">Skip certificate validation (skip_validating_cert)</span> {#skip-validating-cert}

Values: `true` (case-insensitive) exempts from verification; any other value does not. Default: verification stays on; upstream server certificates are verified as the profile's settings say.

```text
skip_validating_cert = true
```

With `true`, the hosts matched by this snippet's `hostname`
entries other than exclusion entries and all-`*` entries land in
`mitm.skip-server-cert-verify-hostname`, and those hosts'
upstream server certificates are not verified; a `*` entry by
itself produces no exempt hosts. This is the same switch as
`skip-server-cert-verify`: `true` in either key exempts, and
another value in the other key does not cancel it.

## <span class="concord-new-title">Source IPs exempt from decryption (skip_src_ip)</span> {#skip-src-ip}

Values: a comma-separated IP list; empty entries do not count. Default: empty; no source is excluded by this key.

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

Each listed address lands in `mitm.client-source-address` as a
`-` exclusion entry, merged with the `client-source-address`
key's entries in line order. Clients from a listed address are
not decrypted; other sources are judged as under
`client-source-address`.

## <span class="concord-new-title">Disabled decrypt hosts (hostname-disabled)</span> {#hostname-disabled}

Values: a comma-separated host list; entry syntax as in `hostname`. Default: empty; no entry is disabled.

```text
[mitm]
hostname-disabled = ads.example.com
```

The entries land in `mitm.hostname-disabled`, after the
profile's corresponding list; a leading `%APPEND%` or `%INSERT%`
mark does not change their position. In the merged `hostname`,
an entry identical to one here — including the `-` exclusion
mark and the port — no longer takes effect; a `hostname` entry
that is only covered by an entry here but written differently
still takes effect. Entries from several lines of this key
accumulate in line order.

## <span class="concord-new-title">HTTP/2 toward the client (h2)</span> {#h2}

Values: `true` (case-insensitive) turns it on; any other value does not. Default: the snippet does not turn it on; `mitm.h2` keeps the profile's setting.

```text
[mitm]
h2 = true
```

With `true` it lands in `mitm.h2`, and HTTP/2 is offered to
clients; HTTP/2 is always offered to servers. This key only
decides whether the snippet turns it on; it does not turn off an
`h2` the profile already has on.

## <span class="concord-new-title">Skip server certificate verification (skip-server-cert-verify)</span> {#skip-server-cert-verify}

Values: `true` (case-insensitive) exempts from verification; any other value does not. Default: verification stays on; upstream server certificates are verified as the profile's settings say.

```text
[mitm]
skip-server-cert-verify = true
```

The same effect and the same switch as `skip_validating_cert`:
with `true`, the hosts matched by this snippet's `hostname`
entries other than exclusion entries and all-`*` entries land in
`mitm.skip-server-cert-verify-hostname`, and those hosts'
upstream server certificates are not verified. `true` in either
of the two keys exempts; another value in the other does not
cancel it.

## <span class="concord-new-title">Client source addresses (client-source-address)</span> {#client-source-address}

Values: a comma-separated list of source addresses or CIDRs; a `-` prefix excludes. Default: empty; clients from all sources can be decrypted.

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

The entries land in `mitm.client-source-address`, after the
profile's corresponding list; a leading `%APPEND%` or `%INSERT%`
mark does not change their position, and an empty-value line adds
no entries. When the list is non-empty, only clients from a
matched source are decrypted, and sources matched by a `-` entry
are not. The addresses in `skip_src_ip` join the same list as
exclusion entries, merged in the order of the lines in the
snippet.
