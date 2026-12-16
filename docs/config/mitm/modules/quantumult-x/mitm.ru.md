# <span class="concord-new-title">Ключи MITM</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm-keys}

Имена ключей не зависят от регистра. Ключи MITM голых строк — ниже;
`hostname` действует и внутри раздела `[mitm]`:

| Ключ | Значения | По умолчанию |
|---|---|---|
| `hostname` | Список хостов через запятую | Пусто |
| `skip_validating_cert` | `true` / другое | Проверять |
| `skip_src_ip` | Список IP через запятую | Пусто |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

- `hostname` перечисляет хосты для расшифровки.
- При `skip_validating_cert = true` от проверки освобождаются
  только хосты, совпадающие с `hostname` этого фрагмента, а записи
  `*` не учитываются; любое другое значение оставляет проверку
  включённой.
- Клиенты с адресов, перечисленных в `skip_src_ip`, не
  расшифровываются.

Ключи ниже стоят внутри раздела `[mitm]`:

| Ключ | Значения | По умолчанию |
|---|---|---|
| `hostname-disabled` | Список хостов через запятую | Пусто |
| `h2` | `true` / другое | Выключено |
| `skip-server-cert-verify` | `true` / другое | Проверять |
| `client-source-address` | Список источников через запятую | Пусто (все) |

- Объединённый `hostname` не содержит записей из
  `hostname-disabled`.
- При `h2 = true` клиентам предлагается HTTP/2.
- `skip-server-cert-verify` даёт тот же эффект, что
  `skip_validating_cert`.
- `client-source-address` расшифровывает только для клиентов
  с этих адресов; префикс `-` исключает.
