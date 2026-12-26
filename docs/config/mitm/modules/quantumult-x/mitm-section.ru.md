# Секция MitM {#mitm}

В секции `[mitm]` собраны настройки MITM в формате ключ-значение; сохранён синтаксис одноимённой секции Surge, а также принимаются собственные ключи адреса источника и проверки Quantumult X.

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### Форма строки {#mitm-form}

В этой секции используются только строки ключ-значение вида `имя = значение`; имена ключей не зависят от регистра, пробелы по обе стороны от знака равенства не учитываются.

### Если опущено {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert` и `skip_src_ip` также можно записывать строками без секции; остальные ключи читаются только в этой секции.

### Как `[MITM]` Surge {#mitm-surge}

Общие для обеих сторон ключи следуют семантике `[MITM]` Surge, например способ сопоставления `hostname`, правила удаления `hostname-disabled` и переключатель `h2`.

### Куда попадают {#mitm-targets}

Значения ключей в итоге попадают в `mitm.hostname`, `mitm.hostname-disabled`, `mitm.h2`, `mitm.skip-server-cert-verify-hostname` или `mitm.client-source-address`; конкретные значения и умолчания — в [Ключах MITM](mitm.md).

### Остальные секции {#other-sections}

Если во фрагменте встречаются другие секции, такие как `[General]`, `[Rule]`, `[Script]`, они читаются по семантике [модулей Surge](../surge/index.md).
