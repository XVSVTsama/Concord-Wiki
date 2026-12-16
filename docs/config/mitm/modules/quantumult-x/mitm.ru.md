# <span class="concord-new-title">Ключи MITM</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm-keys}

### <span class="concord-new-title">Форма ключа</span> {#key-form}

```text
hostname = *.example.com
```

Форма — `ключ = значение`. Имена ключей не зависят от регистра.

### <span class="concord-new-title">Голые строки или раздел `[mitm]`</span> {#bare-or-mitm}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert` и `skip_src_ip` стоят голыми строками или в разделе `[mitm]`.

### <span class="concord-new-title">Внутри раздела `[mitm]`</span> {#in-mitm-section}

Остальные ключи стоят в разделе `[mitm]`.

### <span class="concord-new-title">Опущенный ключ</span> {#omitted-key}

Опущенный ключ оставляет соответствующую настройку профиля без изменений.

## <span class="concord-new-title">`hostname`</span> {#hostname}

```text
hostname = *.example.com, api.example.org, -ads.example.com
hostname = api.example.org:8443
```

### <span class="concord-new-title">Список хостов</span> {#hostname-list}

Значение — список хостов через запятую. Синтаксис записей — как в [`hostname`](../../index.md#hostname) профиля.

### <span class="concord-new-title">Подстановки `*` и `?`</span> {#hostname-wildcard}

```text
hostname = *.example.com
hostname = api?.example.org
```

`*` и `?` — подстановки.

### <span class="concord-new-title">Префикс `-`</span> {#hostname-exclude}

```text
hostname = *.example.com, -ads.example.com
```

Префикс `-` исключает запись.

### <span class="concord-new-title">Суффикс `:порт`</span> {#hostname-port}

```text
hostname = api.example.org:8443
```

Суффикс `:порт` ограничивает запись этим портом.

### <span class="concord-new-title">По умолчанию</span> {#hostname-default}

По умолчанию пусто. Фрагмент не добавляет хостов для расшифровки.

### <span class="concord-new-title">`mitm.hostname`</span> {#hostname-target}

Записи попадают в `mitm.hostname` и объединяются с собственными записями профиля. Записанные здесь хосты HTTPS расшифровываются.

### <span class="concord-new-title">Метки позиции объединения</span> {#hostname-marks}

Метка `%INSERT%` или `%APPEND%` в начале значения определяет место записей в объединённом списке. См. два раздела ниже.

### <span class="concord-new-title">Несколько строк</span> {#hostname-accumulate}

Записи нескольких строк `hostname` накапливаются в порядке строк.

### <span class="concord-new-title">Диапазон освобождённых хостов</span> {#hostname-verify-range}

Записи этого ключа — также диапазон хостов, которые `skip_validating_cert` и `skip-server-cert-verify` освобождают от проверки.

### <span class="concord-new-title">`%INSERT%`</span> {#insert}

```text
hostname = %INSERT% *.example.com
```

Записи `%INSERT%` стоят после `hostname` профиля и перед добавленными строками других модулей.

### <span class="concord-new-title">`%APPEND%`</span> {#append}

```text
hostname = %APPEND% *.example.com
```

Записи `%APPEND%` или без метки стоят после `hostname` профиля и всех строк `%INSERT%`.

## <span class="concord-new-title">`skip_validating_cert`</span> {#skip-validating-cert}

```text
skip_validating_cert = true
```

### <span class="concord-new-title">`true`</span> {#skip-validating-cert-true}

`true` без учёта регистра освобождает от проверки. Любое другое значение — нет.

### <span class="concord-new-title">По умолчанию</span> {#skip-validating-cert-default}

По умолчанию проверка остаётся включённой. Сертификаты серверов проверяются по настройкам профиля.

### <span class="concord-new-title">Освобождённые хосты</span> {#skip-validating-cert-hosts}

При `true` хосты, совпадающие с записями `hostname` этого фрагмента, кроме записей-исключений и записей из одних `*`, попадают в `mitm.skip-server-cert-verify-hostname`. Сертификаты серверов этих хостов не проверяются.

### <span class="concord-new-title">Запись из одних `*`</span> {#skip-validating-cert-star}

Запись `*` сама по себе освобождённых хостов не даёт.

### <span class="concord-new-title">Тот же переключатель, что `skip-server-cert-verify`</span> {#skip-validating-cert-switch}

Это тот же переключатель, что и `skip-server-cert-verify`. `true` в любом из ключей освобождает, а другое значение в другом ключе этого не отменяет.

## <span class="concord-new-title">`skip_src_ip`</span> {#skip-src-ip}

```text
skip_src_ip = 192.168.1.10, 192.168.1.11
```

### <span class="concord-new-title">Список IP</span> {#skip-src-ip-list}

Значение — список IP через запятую. Пустые записи не учитываются.

### <span class="concord-new-title">По умолчанию</span> {#skip-src-ip-default}

По умолчанию пусто. Этот ключ никого не исключает по источнику.

### <span class="concord-new-title">`mitm.client-source-address`</span> {#skip-src-ip-target}

Каждый перечисленный адрес попадает в `mitm.client-source-address` как запись-исключение с `-`. Он объединяется с записями ключа `client-source-address` в порядке строк.

### <span class="concord-new-title">Перечисленные источники</span> {#skip-src-ip-sources}

Клиенты с перечисленного адреса не расшифровываются. Остальные источники оцениваются как в `client-source-address`.

## <span class="concord-new-title">`hostname-disabled`</span> {#hostname-disabled}

```text
[mitm]
hostname-disabled = ads.example.com
```

### <span class="concord-new-title">Список хостов</span> {#hostname-disabled-list}

Значение — список хостов через запятую. Синтаксис записей — как в `hostname`.

### <span class="concord-new-title">По умолчанию</span> {#hostname-disabled-default}

По умолчанию пусто. Ни одна запись не отключается.

### <span class="concord-new-title">`mitm.hostname-disabled`</span> {#hostname-disabled-target}

Записи попадают в `mitm.hostname-disabled`, после соответствующего списка профиля. Начальная метка `%APPEND%` или `%INSERT%` их позицию не меняет.

### <span class="concord-new-title">Полностью совпадающая запись</span> {#hostname-disabled-identical}

```text
hostname = ads.example.com
hostname-disabled = ads.example.com
```

В объединённом `hostname` запись, полностью совпадающая с записью здесь, больше не действует. Полное совпадение включает метку исключения `-` и порт.

### <span class="concord-new-title">Лишь покрытая запись</span> {#hostname-disabled-covered}

Запись `hostname`, лишь покрытая записью здесь, но записанная иначе, по-прежнему действует.

### <span class="concord-new-title">Несколько строк</span> {#hostname-disabled-accumulate}

Записи нескольких строк этого ключа накапливаются в порядке строк.

## <span class="concord-new-title">`h2`</span> {#h2}

```text
[mitm]
h2 = true
```

### <span class="concord-new-title">`true`</span> {#h2-true}

`true` без учёта регистра включает. Любое другое значение — нет.

### <span class="concord-new-title">По умолчанию</span> {#h2-default}

По умолчанию фрагмент не включает. `mitm.h2` сохраняет настройку профиля.

### <span class="concord-new-title">`mitm.h2`</span> {#h2-target}

При `true` значение попадает в `mitm.h2`, и клиентам предлагается HTTP/2. Серверам HTTP/2 предлагается всегда.

### <span class="concord-new-title">Не выключает `h2` профиля</span> {#h2-no-off}

Этот ключ решает только, включает ли фрагмент. Уже включённый в профиле `h2` он не выключает.

## <span class="concord-new-title">`skip-server-cert-verify`</span> {#skip-server-cert-verify}

```text
[mitm]
skip-server-cert-verify = true
```

### <span class="concord-new-title">`true`</span> {#skip-server-cert-verify-true}

`true` без учёта регистра освобождает от проверки. Любое другое значение — нет.

### <span class="concord-new-title">По умолчанию</span> {#skip-server-cert-verify-default}

По умолчанию проверка остаётся включённой. Сертификаты серверов проверяются по настройкам профиля.

### <span class="concord-new-title">Освобождённые хосты</span> {#skip-server-cert-verify-hosts}

При `true` хосты, совпадающие с записями `hostname` этого фрагмента, кроме записей-исключений и записей из одних `*`, попадают в `mitm.skip-server-cert-verify-hostname`. Сертификаты серверов этих хостов не проверяются.

### <span class="concord-new-title">Тот же переключатель, что `skip_validating_cert`</span> {#skip-server-cert-verify-switch}

Тот же эффект и тот же переключатель, что и `skip_validating_cert`. `true` в любом из двух ключей освобождает; другое значение в другом этого не отменяет.

## <span class="concord-new-title">`client-source-address`</span> {#client-source-address}

```text
[mitm]
client-source-address = 192.168.1.0/24, -192.168.1.10
```

### <span class="concord-new-title">Список источников</span> {#client-source-address-list}

Значение — список адресов источников или CIDR через запятую. Префикс `-` исключает.

### <span class="concord-new-title">По умолчанию</span> {#client-source-address-default}

По умолчанию пусто. Расшифровываться могут клиенты со всех источников.

### <span class="concord-new-title">`mitm.client-source-address`</span> {#client-source-address-target}

Записи попадают в `mitm.client-source-address`, после соответствующего списка профиля. Начальная метка `%APPEND%` или `%INSERT%` их позицию не меняет.

### <span class="concord-new-title">Строка с пустым значением</span> {#client-source-address-empty}

Строка с пустым значением записей не добавляет.

### <span class="concord-new-title">Непустой список</span> {#client-source-address-nonempty}

Когда список непуст, расшифровываются только клиенты с совпавшего источника. Источники, совпадающие с записью `-`, — нет.

### <span class="concord-new-title">Объединение с `skip_src_ip`</span> {#client-source-address-merge}

Адреса из `skip_src_ip` присоединяются к тому же списку записями-исключениями. Они объединяются в порядке строк фрагмента.
