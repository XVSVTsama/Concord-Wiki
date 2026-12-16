# <span class="concord-new-title">Расшифровка HTTPS (`[MITM]`)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

`hostname` называет HTTPS-хосты для расшифровки. Пропуск
ключа оставляет соответствующую настройку конфигурации
неизменной. Имена ключей не зависят от регистра.

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

| Ключ (тип значения) | Примечание |
|---|---|
| `hostname` (список хостов) | Хосты, которые этот модуль просит расшифровывать |
| `hostname-disabled` (список хостов) | Эти записи отсутствуют в итоговом `hostname` |
| `h2` (`true`) | Предлагать клиентам HTTP/2 |
| `skip-server-cert-verify` (`true`) | Сертификаты вышестоящих серверов для хостов, совпадающих с `hostname` этого модуля, не проверяются |
| `client-source-address` (список адресов/CIDR) | Расшифровывать только для клиентов из этих источников |

## <span class="concord-new-title">hostname</span> {#hostname}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = %INSERT% api.example.com
```

Список хостов с синтаксисом хостов `hostname` конфигурации
([MITM](../../index.md#hostname-语法)), включая подстановочные
знаки `*` и `?`, исключения с `-` и суффиксы `:порт`. Записи
входят в `mitm.hostname` конфигурации, их позицию определяет
маркер в начале значения:

| Маркер | Позиция |
|---|---|
| `%INSERT%` | После `hostname` конфигурации, перед добавленными строками других модулей |
| `%APPEND%` или без маркера | После `hostname` конфигурации и всех строк `%INSERT%` |

Строки с одним маркером сохраняют порядок модулей и затем
порядок строк. Пропуск ключа оставляет `mitm.hostname`
конфигурации неизменным. Записи этого ключа также определяют
круг хостов, для которых действует
`skip-server-cert-verify`.

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
[MITM]
hostname-disabled = ads.example.com
```

Список хостов с синтаксисом хостов
[`hostname`](#hostname). Записи следуют за
`mitm.hostname-disabled` конфигурации; начальные `%INSERT%`
и `%APPEND%` не меняют позицию, а записи из нескольких строк
накапливаются по порядку строк. Запись, тождественная записи
в итоговом `hostname`, включая её маркер исключения `-` и
порт, больше не действует. Пропуск ключа оставляет
`mitm.hostname-disabled` конфигурации неизменным.

## <span class="concord-new-title">h2</span> {#h2}

```text
[MITM]
h2 = true
```

При значении `true` (без учёта регистра) объединённый
`mitm.h2` включён, и клиентам предлагается HTTP/2; результат
тот же, когда любой модуль пишет `h2 = true`. При любом
другом значении или при пропуске ключа `mitm.h2` конфигурации
неизменен. `h2` независим от `hostname`: этот ключ не
добавляет и не убирает хосты для расшифровки.

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

При значении `true` (без учёта регистра) сертификаты
вышестоящих серверов не проверяются для хостов, совпадающих с
записями [`hostname`](#hostname) этого модуля, кроме
записей-исключений и записей `*`; эти хосты входят в
`mitm.skip-server-cert-verify-hostname` конфигурации, следуя
за соответствующим списком конфигурации. При любом другом
значении или при пропуске ключа хосты не добавляются, а
соответствующий список конфигурации неизменен. Круг этого
ключа достигает только записей `hostname` этого модуля; он не
меняет сам `mitm.skip-server-cert-verify` конфигурации.

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
[MITM]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

Список адресов/CIDR; каждая запись — адрес или CIDR, а
префикс `-` исключает. Записи следуют за
`mitm.client-source-address` конфигурации; начальные
`%INSERT%` и `%APPEND%` не меняют позицию, а записи из
нескольких строк накапливаются по порядку строк. Когда
итоговый список непуст, расшифровка — только для клиентов из
этих источников. Пропуск ключа оставляет
`mitm.client-source-address` конфигурации неизменным.
