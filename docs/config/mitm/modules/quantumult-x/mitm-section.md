# <span class="concord-new-title">MitM 段</span> <span class="concord-new-badge">✦ Concord 新增</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### <span class="concord-new-title">行形</span> {#mitm-form}

键名不分大小写。

### <span class="concord-new-title">省略时</span> {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`、`skip_validating_cert` 与 `skip_src_ip` 也可以写成裸行。其余键位于本段内。

### <span class="concord-new-title">同 Surge `[MITM]`</span> {#mitm-surge}

`[mitm]` 的作用同 Surge 的 `[MITM]`。

### <span class="concord-new-title">落入位置</span> {#mitm-targets}

各键分别落入：

- `mitm.hostname`
- `mitm.hostname-disabled`
- `mitm.h2`
- `mitm.skip-server-cert-verify-hostname`
- `mitm.client-source-address`

键的取值与默认见 [MITM 键](mitm.md)。

### <span class="concord-new-title">其他段</span> {#other-sections}

其他段的作用同 [Surge 模块](../surge/index.md)。
