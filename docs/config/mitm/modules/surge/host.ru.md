# <span class="concord-new-title">`[Host]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#host}

Каждая строка — `домен = цель`; домен может нести подстановочные знаки
`*`.

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

Формы цели:

| Форма цели | Примечание |
|---|---|
| `1.2.3.4`, `1.2.3.4, 5.6.7.8` | IP через запятую |
| `alias.example.com` | Домен-псевдоним; можно смешивать с IP |
| `server:<DNS-сервер>` | `nameserver-policy` этого домена; формы серверов как в `[General]` |
| `script:<имя-скрипта>` | Разрешается этим скриптом `dns` |

Для одного домена итоговая запись — запись поздней строки; если тот же
домен есть в конфигурации, итоговая запись — запись модуля.
