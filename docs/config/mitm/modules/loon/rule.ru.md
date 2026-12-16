# <span class="concord-new-title">Правила</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rule-remote-rule}

Базовая форма `[Rule]` — как в Surge, её строки находятся перед собственными правилами конфигурации.

```text
DOMAIN-SUFFIX,example.com
DOMAIN-SUFFIX,example.com,no-resolve
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

В строке, где третий сегмент — параметр или пуст, политика — `DIRECT`.

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

Ссылается на удалённый набор правил; политика по умолчанию — `DIRECT`.

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

Без политики политика — `DIRECT`.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
```

`update-interval` — интервал обновления в секундах.

#### <span class="concord-new-title">Отрицательное значение и пропуск</span>

```text
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy
```

Отрицательное значение означает отсутствие обновлений. Без него интервал
обновления — значение хоста по умолчанию.

#### <span class="concord-new-title">no-resolve</span>

```text
https://cdn.test/rules.txt,Proxy,no-resolve
```

`no-resolve` в той же строке означает, что совпадение не запускает
разрешение DNS.

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```
