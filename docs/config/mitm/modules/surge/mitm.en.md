# <span class="concord-new-title">`[MITM]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

`hostname` names the HTTPS hosts to decrypt. Omitting a key leaves the
corresponding configuration setting unchanged.

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

The keys are as follows:

| Key (value type) | Notes |
|---|---|
| `hostname` (host list) | Hosts this module asks to decrypt |
| `hostname-disabled` (host list) | These entries are absent from the final `hostname` |
| `h2` (`true`) | Offer HTTP/2 to clients |
| `skip-server-cert-verify` (`true`) | Upstream server certificates are not verified for hosts matched by this module's `hostname` |
| `client-source-address` (address/CIDR list) | Decrypt only for clients from these sources |

Host syntax in `hostname` is as in the configuration's `hostname`
([MITM](../../index.md)). The marker and the position of `hostname` in
the final list:

| Marker | Position |
|---|---|
| `%INSERT%` | After the configuration `hostname`, before other modules' appended lines |
| `%APPEND%` or no marker | After the configuration `hostname` and all `%INSERT%` lines |

`hostname-disabled` and `client-source-address` follow the
corresponding configuration lists regardless of marker.

The value of `h2` and `skip-server-cert-verify` is `true`
(case-insensitive). `skip-server-cert-verify` applies to hosts matched
by entries of this module's `hostname` other than exclusion entries
and `*` entries.
