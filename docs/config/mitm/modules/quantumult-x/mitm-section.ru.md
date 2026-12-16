# <span class="concord-new-title">Раздел MitM</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### <span class="concord-new-title">Форма строки</span> {#mitm-form}

Имена ключей не зависят от регистра.

### <span class="concord-new-title">Если опущено</span> {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert` и `skip_src_ip` могут также стоять голыми строками. Остальные ключи стоят в этом разделе.

### <span class="concord-new-title">Как `[MITM]` Surge</span> {#mitm-surge}

`[mitm]` действует так же, как `[MITM]` Surge.

### <span class="concord-new-title">Куда попадают ключи</span> {#mitm-targets}

Его ключи попадают в:

- `mitm.hostname`
- `mitm.hostname-disabled`
- `mitm.h2`
- `mitm.skip-server-cert-verify-hostname`
- `mitm.client-source-address`

Значения и умолчания ключей — в [Ключах MITM](mitm.md).

### <span class="concord-new-title">Остальные разделы</span> {#other-sections}

Остальные разделы действуют так же, как в [модулях Surge](../surge/index.md).
