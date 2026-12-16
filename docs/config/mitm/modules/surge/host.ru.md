# <span class="concord-new-title">Локальное сопоставление DNS</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#host}

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

Цели IP, псевдонима и `script:` попадают в `hosts` конфигурации, цели `server:` — в `dns.nameserver-policy` конфигурации, у двух мест назначения свои записи для домена, не перезаписывающие друг друга; внутри одного места при нескольких строках для домена остаётся запись поздней строки, против конфигурации выигрывает запись модуля, а пропуск раздела оставляет оба списка без изменений.

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
api.example.com = 1.2.3.4, 5.6.7.8
*.cdn.example.com = 1.2.3.4
```

Цель — один или несколько IP, становящиеся в порядке записи значением записи этого домена в `hosts` конфигурации.

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
api.example.com = alias.example.com, 1.2.3.4
```

Цель — домен-псевдоним, который можно смешивать с IP в одной строке, становящийся в порядке записи значением записи этого домена в `hosts` конфигурации.

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

Цель — один DNS-сервер (пишется как серверные элементы [`[General]`](general.md#dns-server), включая IP, `system` и URL схем), запись попадает в `dns.nameserver-policy` конфигурации, домен соответствует этому одному серверу.

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

Цель — имя скрипта [`dns`](script.md#dns), запись попадает в `hosts` конфигурации, домен отвечает скрипт `dns` с тем же именем; скрипт может быть объявлен в разделе `[Script]` этого модуля или быть скриптом `dns`, объявленным самой конфигурацией.
