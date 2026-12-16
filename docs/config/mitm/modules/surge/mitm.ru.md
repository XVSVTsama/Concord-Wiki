# <span class="concord-new-title">`[MITM]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

`hostname` называет HTTPS-хосты для расшифровки. Пропуск ключа
оставляет соответствующую настройку конфигурации неизменной.

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

Ключи следующие:

| Ключ (тип значения) | Примечание |
|---|---|
| `hostname` (список хостов) | Хосты, которые этот модуль просит расшифровывать |
| `hostname-disabled` (список хостов) | Эти записи отсутствуют в итоговом `hostname` |
| `h2` (`true`) | Предлагать клиентам HTTP/2 |
| `skip-server-cert-verify` (`true`) | Сертификаты вышестоящих серверов для хостов, совпадающих с `hostname` этого модуля, не проверяются |
| `client-source-address` (список адресов/CIDR) | Расшифровывать только для клиентов из этих источников |

Синтаксис хостов в `hostname` — как у `hostname` конфигурации
([MITM](../../index.md)). Маркер и позиция `hostname` в итоговом
списке:

| Маркер | Позиция |
|---|---|
| `%INSERT%` | После `hostname` конфигурации, перед добавленными строками других модулей |
| `%APPEND%` или без маркера | После `hostname` конфигурации и всех строк `%INSERT%` |

`hostname-disabled` и `client-source-address` следуют за
соответствующими списками конфигурации независимо от маркера.

Значение `h2` и `skip-server-cert-verify` — `true` (без учёта
регистра). `skip-server-cert-verify` действует для хостов, совпадающих
с записями `hostname` этого модуля, кроме записей-исключений и записей
`*`.
