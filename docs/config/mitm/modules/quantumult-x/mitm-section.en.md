# <span class="concord-new-title">MitM section</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### <span class="concord-new-title">Line form</span> {#mitm-form}

Key names are case-insensitive.

### <span class="concord-new-title">When omitted</span> {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert`, and `skip_src_ip` may also sit as bare lines. The other keys sit in this section.

### <span class="concord-new-title">As Surge `[MITM]`</span> {#mitm-surge}

`[mitm]` has the same effect as Surge's `[MITM]`.

### <span class="concord-new-title">Where the keys land</span> {#mitm-targets}

Its keys land in:

- `mitm.hostname`
- `mitm.hostname-disabled`
- `mitm.h2`
- `mitm.skip-server-cert-verify-hostname`
- `mitm.client-source-address`

The keys' values and defaults are in [MITM keys](mitm.md).

### <span class="concord-new-title">Other sections</span> {#other-sections}

Other sections have the same effect as in [Surge modules](../surge/index.md).
