# <span class="concord-new-title">Расшифровка HTTPS</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

`hostname` называет HTTPS-хосты для расшифровки.

Пропуск ключа оставляет соответствующую настройку конфигурации неизменной. Имена ключей не зависят от регистра.

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
SKIP-SERVER-CERT-VERIFY = true
```

## <span class="concord-new-title">hostname</span> {#hostname}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = %INSERT% api.example.com
hostname = %APPEND% cdn?.example.com, api.example.com:8443
```

Список хостов с синтаксисом хостов `hostname` конфигурации ([MITM](../../index.md#hostname-语法)).

Синтаксис хостов включает подстановки `*` и `?`, исключения `-` и суффиксы `:порт`.

### <span class="concord-new-title">Место попадания и порядок</span>

Записи входят в `mitm.hostname` конфигурации, их позиция определяется маркером в начале значения.

Строки с тем же маркером сохраняют порядок модулей, затем порядок строк.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `mitm.hostname` конфигурации неизменным.

### <span class="concord-new-title">Диапазон `skip-server-cert-verify`</span>

Записи этого ключа также определяют диапазон хостов, к которым применяется `skip-server-cert-verify`.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[MITM]
hostname = %INSERT% api.example.com
```

Записи встают после `hostname` конфигурации, перед добавленными строками других модулей.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
hostname = cdn.example.com
```

Записи с `%APPEND%` или без маркера встают после `hostname` конфигурации и всех строк `%INSERT%`.

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
[MITM]
hostname-disabled = ads.example.com
hostname-disabled = %APPEND% tracker.example.com
```

Список хостов с синтаксисом хостов [`hostname`](#hostname).

### <span class="concord-new-title">Позиция и несколько строк</span>

```text
[MITM]
hostname-disabled = %INSERT% ads.example.com
hostname-disabled = %APPEND% tracker.example.com
hostname-disabled = cdn.example.com
```

Записи следуют за `mitm.hostname-disabled` конфигурации.

Начальный `%INSERT%` или `%APPEND%` не меняет позицию.

Записи из нескольких строк накапливаются в порядке строк.

### <span class="concord-new-title">Запись, тождественная записи в итоговом `hostname`</span>

Запись, тождественная записи в итоговом `hostname`, включая её маркер исключения `-` и порт, больше не действует.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `mitm.hostname-disabled` конфигурации неизменным.

## <span class="concord-new-title">h2</span> {#h2}

```text
[MITM]
h2 = true
```

### <span class="concord-new-title">`h2 = true`</span>

При значении `true` (без учёта регистра) объединённый `mitm.h2` включён.

HTTP/2 тогда предлагается клиентам.

Результат тот же, когда любой модуль пишет `h2 = true`.

### <span class="concord-new-title">Другие значения и пропуск</span>

При любом другом значении или при пропуске ключа `mitm.h2` конфигурации неизменен.

### <span class="concord-new-title">С `hostname`</span>

`h2` независим от `hostname`.

Этот ключ не добавляет и не удаляет хосты для расшифровки.

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

### <span class="concord-new-title">`skip-server-cert-verify = true`</span>

При значении `true` (без учёта регистра) хосты в диапазоне — те, что совпали с записями [`hostname`](#hostname) этого модуля, кроме записей-исключений и записей `*`.

Сертификаты вышестоящих серверов для этих хостов не проверяются.

Эти хосты входят в `mitm.skip-server-cert-verify-hostname` конфигурации, следуя за соответствующим списком конфигурации.

### <span class="concord-new-title">Другие значения и пропуск</span>

При любом другом значении или при пропуске ключа хосты не добавляются.

Соответствующий список конфигурации неизменен.

### <span class="concord-new-title">Область</span>

Диапазон этого ключа достигает только записей `hostname` этого модуля.

Он не меняет сам `mitm.skip-server-cert-verify` конфигурации.

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
[MITM]
client-source-address = 192.168.1.0/24, -192.168.1.10
client-source-address = %APPEND% 10.0.0.0/8
```

Список адресов/CIDR; каждая запись — адрес или CIDR, а префикс `-` исключает.

### <span class="concord-new-title">Позиция и несколько строк</span>

```text
[MITM]
client-source-address = %INSERT% 192.168.1.0/24
client-source-address = %APPEND% 10.0.0.0/8
client-source-address = 172.16.0.0/12
```

Записи следуют за `mitm.client-source-address` конфигурации.

Начальный `%INSERT%` или `%APPEND%` не меняет позицию.

Записи из нескольких строк накапливаются в порядке строк.

### <span class="concord-new-title">Итоговый список непуст</span>

Когда итоговый список непуст, расшифровка — только для клиентов из этих источников.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `mitm.client-source-address` конфигурации неизменным.
