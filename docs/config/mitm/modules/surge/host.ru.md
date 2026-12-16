# <span class="concord-new-title">Локальное сопоставление DNS</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#host}

Каждая строка — `домен = цель`; домен может нести
подстановочные знаки `*`. Пропуск этого раздела оставляет
`hosts` и `dns.nameserver-policy` конфигурации неизменными.

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

Цели IP, псевдонима и `script:` попадают в `hosts`
конфигурации; цели `server:` — в `dns.nameserver-policy`.
Внутри одного места назначения для одного домена в нескольких
строках итоговая запись — запись поздней строки, а если тот же
домен есть в конфигурации, итоговая запись — запись модуля.
Два места назначения хранят свои записи для домена и не
перезаписывают друг друга.

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
```

Цель — один или несколько IP через запятую, становящиеся
значением записи этого домена в `hosts` конфигурации в порядке
записи. Домен может нести подстановочные знаки `*`, как в
`*.cdn.example.com`. Когда поздняя строка для того же домена
пишет цель IP или псевдонима, итоговая запись — цель поздней
строки.

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
[Host]
api.example.com = alias.example.com, 1.2.3.4
```

Цель — домен-псевдоним, который можно смешивать с IP в одной
строке через запятую; в смеси они становятся значением записи
этого домена в `hosts` конфигурации в порядке записи. Цели
псевдонима и IP делят место назначения `hosts`, поэтому для
одного домена в нескольких строках итоговая запись — запись
поздней строки.

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
[Host]
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

Цель начинается с `server:`, за которым следует один
DNS-сервер в формах серверов
[`[General]`](general.md#dns-server): IP, `system` или URL
одной из этих схем. Запись попадает в
`dns.nameserver-policy` конфигурации, сопоставляя домен этому
одному серверу. Для одного домена в нескольких строках
`server:` итоговая запись — сервер поздней строки; строка IP,
псевдонима или `script:` для того же домена хранит отдельную
запись в `hosts` и не перезаписывает эту.

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

Цель начинается с `script:`, за которым следует имя скрипта
[`dns`](script.md#dns). Запись попадает в `hosts`
конфигурации, и этот домен разрешается скриптом `dns` с этим
именем. Скрипт может быть объявлен в разделе `[Script]` этого
модуля или быть скриптом `dns`, объявленным самой
конфигурацией. Для одного домена в нескольких строках
итоговая запись — цель поздней строки, деля место назначения
`hosts` с целями IP и псевдонима.
