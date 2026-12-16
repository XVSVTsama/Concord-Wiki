# <span class="concord-new-title">Правила фильтрации</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#filter}

Правило фильтрации определяет, какую политику выберет соединение, —
по домену, IP и подобным условиям. По одному в строке:

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

Полная форма: `<тип>,<нагрузка>,<политика>[,параметры…]`.
Типы не зависят от регистра; политика обязательна.

| Тип | Совпадает как Surge | Нагрузка |
|---|---|---|
| `host` | `DOMAIN` | Домен |
| `host-suffix` | `DOMAIN-SUFFIX` | Суффикс домена |
| `host-keyword` | `DOMAIN-KEYWORD` | Ключевое слово в домене |
| `host-wildcard` | `DOMAIN-WILDCARD` | Домен с `*` |
| `ip-cidr` | `IP-CIDR` | CIDR IPv4 |
| `ip6-cidr` | `IP-CIDR6` | CIDR IPv6 |
| `geoip` | `GEOIP` | Код страны |
| `ip-asn` | `IP-ASN` | ASN |
| `user-agent` | `USER-AGENT` | Строка совпадения User-Agent |

- Правила модуля идут перед правилами профиля.
- Политика `proxy` действует так же, как `PROXY`; остальные политики и
  параметры — как в `[Rule]` Surge (например, `reject`, `direct`
  и имена, сопоставленные через `module-policy`).
