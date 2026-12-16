# <span class="concord-new-title">Расшифровка HTTPS</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
SKIP-SERVER-CERT-VERIFY = true
```

`hostname` перечисляет HTTPS-хосты для расшифровки, имена ключей без учёта регистра, а пропуск ключа оставляет соответствующую настройку конфигурации без изменений.

## <span class="concord-new-title">hostname</span> {#hostname}

```text
hostname = %APPEND% *.example.com, -ads.example.com
hostname = %INSERT% api.example.com
hostname = %APPEND% cdn?.example.com, api.example.com:8443
```

Список хостов (синтаксис хостов как у `hostname` конфигурации, [MITM](../../index.md#hostname-语法)), записи попадают в `mitm.hostname` конфигурации на позицию, определяемую начальным маркером, строки с одним маркером упорядочены по модулям и строкам, записи этого ключа также определяют область хостов `skip-server-cert-verify`.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
hostname = %INSERT% api.example.com
```

Записи стоят после `hostname` конфигурации и перед добавленными строками других модулей.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
hostname = %APPEND% *.example.com, -ads.example.com
hostname = cdn.example.com
```

Записи `%APPEND%` или без маркера стоят после `hostname` конфигурации и всех строк `%INSERT%`.

## <span class="concord-new-title">hostname-disabled</span> {#hostname-disabled}

```text
hostname-disabled = %INSERT% ads.example.com
hostname-disabled = %APPEND% tracker.example.com
hostname-disabled = cdn.example.com
```

Список хостов (синтаксис хостов как у [`hostname`](#hostname)), записи идут после `mitm.hostname-disabled` конфигурации, начальный маркер позицию не меняет, несколько строк накапливаются по порядку строк; запись, полностью одинаковая с записью итогового `hostname`, включая маркер исключения `-` и порт, больше не действует.

## <span class="concord-new-title">h2</span> {#h2}

```text
h2 = true
```

Значение `true` (без учёта регистра, тот же результат, какой бы модуль ни писал `h2 = true`) включает `mitm.h2` в объединённом результате и предлагает клиентам HTTP/2, другое значение или пропуск оставляют `mitm.h2` конфигурации без изменений; ключ независим от `hostname` и хосты для расшифровки не добавляет и не убирает.

## <span class="concord-new-title">skip-server-cert-verify</span> {#skip-server-cert-verify}

```text
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

При значении `true` (без учёта регистра) хосты, совпавшие с записями [`hostname`](#hostname) этого модуля, кроме записей-исключений и записей `*`, пропускают проверку сертификата вышестоящего сервера, эти хосты попадают в `mitm.skip-server-cert-verify-hostname` конфигурации после соответствующего списка конфигурации; другое значение или пропуск таких хостов не добавляют, область охватывает только записи `hostname` этого модуля, а сам `mitm.skip-server-cert-verify` конфигурации не меняется.

## <span class="concord-new-title">client-source-address</span> {#client-source-address}

```text
client-source-address = %INSERT% 192.168.1.0/24
client-source-address = %APPEND% 10.0.0.0/8
client-source-address = 172.16.0.0/12
```

Список адресов/CIDR (каждый элемент — адрес или CIDR, префикс `-` означает исключение), записи идут после `mitm.client-source-address` конфигурации, начальный маркер позицию не меняет, несколько строк накапливаются по порядку строк; когда итоговый список непуст, расшифровываются только клиенты из этих источников.
