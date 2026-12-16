# <span class="concord-new-title">Локальное сопоставление DNS</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#host}

Каждая строка — `домен = цель`; домен может нести подстановки `*`.

Пропуск этого раздела оставляет `hosts` и `dns.nameserver-policy` конфигурации неизменными.

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

### <span class="concord-new-title">Места попадания</span>

- Цели IP, псевдоним и `script:`: `hosts` конфигурации
- Цели `server:`: `dns.nameserver-policy` конфигурации

### <span class="concord-new-title">Один домен в нескольких строках в одном месте попадания</span>

Внутри одного места попадания для одного домена в нескольких строках итоговая запись — запись поздней строки.

### <span class="concord-new-title">Тот же домен, что в конфигурации</span>

Где конфигурация имеет тот же домен, итоговая запись — запись модуля.

### <span class="concord-new-title">Два места попадания</span>

Два места попадания держат свои записи для домена и не перезаписывают друг друга.

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
```

Цель — один или несколько IP через запятую.

Они становятся значением записи этого домена в `hosts` конфигурации в порядке записи.

### <span class="concord-new-title">Домен с подстановкой</span>

```text
[Host]
*.cdn.example.com = 1.2.3.4
```

Домен может нести подстановки `*`, как в `*.cdn.example.com`.

### <span class="concord-new-title">Поздняя строка для того же домена</span>

Когда поздняя строка для того же домена пишет цель IP или псевдоним, итоговая запись — цель поздней строки.

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
[Host]
api.example.com = alias.example.com, 1.2.3.4
```

Цель — домен-псевдоним, который может смешиваться с IP в одной строке через запятую.

В смеси они становятся значением записи этого домена в `hosts` конфигурации в порядке записи.

### <span class="concord-new-title">Место попадания и несколько строк</span>

Цели-псевдонимы и IP делят место попадания `hosts`.

Для одного домена в нескольких строках итоговая запись — запись поздней строки.

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
[Host]
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

Цель начинается с `server:`, за которым следует один DNS-сервер.

Его формы — формы серверов [`[General]`](general.md#dns-server): IP, `system` или URL одной из этих схем.

### <span class="concord-new-title">Место попадания</span>

Запись попадает в `dns.nameserver-policy` конфигурации, сопоставляя домен этому одному серверу.

### <span class="concord-new-title">Один домен в нескольких строках</span>

Для одного домена в нескольких строках `server:` итоговая запись — сервер поздней строки.

Строка IP, псевдонима или `script:` для того же домена держит отдельную запись в `hosts` и не перезаписывает эту.

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

Цель начинается с `script:`, за которым следует имя [скрипта `dns`](script.md#dns).

### <span class="concord-new-title">Место попадания</span>

Запись попадает в `hosts` конфигурации, и этот домен разрешается скриптом `dns` этого имени.

### <span class="concord-new-title">Где объявлен скрипт</span>

Скрипт может быть объявлен в разделе `[Script]` этого модуля.

Он также может быть скриптом `dns`, который объявляет сама конфигурация.

### <span class="concord-new-title">Один домен в нескольких строках</span>

Для одного домена в нескольких строках итоговая запись — цель поздней строки.

Он делит место попадания `hosts` с целями IP и псевдонимами.
