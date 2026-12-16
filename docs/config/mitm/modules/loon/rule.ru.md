# <span class="concord-new-title">Правила</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#rule-remote-rule}

Базовая форма `[Rule]` — как в Surge, а строки находятся перед собственными правилами конфигурации.

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

В третьем сегменте записан параметр или он оставлен пустым.

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,tag=Пример
```

Ссылается на удалённый набор правил.

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

При пропущенной политике политика — `DIRECT`.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy,no-resolve
```

`update-interval` — интервал обновления в секундах; отрицательное значение означает отсутствие обновления, а при пропуске — значение хоста по умолчанию. `no-resolve` в той же строке означает, что совпадение не вызывает разрешение DNS.
