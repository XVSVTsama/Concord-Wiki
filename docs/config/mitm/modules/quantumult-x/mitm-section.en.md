# MitM section {#mitm}

The `[mitm]` section collects MITM-related key-value settings, follows the same-named section's form in Surge, and accepts Quantumult X's own source addresses and verification keys.

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### Line form {#mitm-form}

This section uses only `name = value` key-value lines; key names are case-insensitive, and whitespace on either side of the equals sign does not count.

### When omitted {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert`, and `skip_src_ip` may also be written as bare lines; the other keys are read only inside this section.

### Same as Surge `[MITM]` {#mitm-surge}

Keys common to both retain Surge `[MITM]` semantics, such as how `hostname` matches, `hostname-disabled` deletion rules, and the `h2` switch.

### Where the keys land {#mitm-targets}

The values of the keys ultimately enter `mitm.hostname`, `mitm.hostname-disabled`, `mitm.h2`, `mitm.skip-server-cert-verify-hostname`, or `mitm.client-source-address`; for specific values and defaults, see [MITM keys](mitm.md).

### Other sections {#other-sections}

If other sections such as `[General]`, `[Rule]`, or `[Script]` appear in the snippet, they are read according to the semantics of [Surge modules](../surge/index.md).
