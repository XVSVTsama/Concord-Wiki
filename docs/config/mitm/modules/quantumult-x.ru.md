---
description: "Фрагменты Quantumult X MITM в Concord: правила фильтрации, формы строк перезаписи и задач."
---

# <span class="concord-new-title">Фрагменты Quantumult X</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#quantumult-x}

Читаются `[rewrite_local]`, `[filter_local]` и `[task_local]`,
а также голые строки перед первым разделом. Внутри трёх разделов каждая строка распознаётся по её форме, а не делится по имени раздела;
голые строки вне разделов читаются только перед первым разделом. Строки в `[rewrite_remote]`, `[filter_remote]` и
`[server_remote]` не действуют; `[server_local]` и `[policy]` не действуют,
и `[http_backend]` не действует. Раздел `[mitm]` — как `[MITM]` Surge.

Каждая строка распознаётся по следующим формам:

- ***Ключи MITM*** `hostname = …`, `skip_validating_cert = true`,
  `skip_src_ip = <IP>[,…]`. Каждая запись `skip_src_ip` читается как исключённый
  `client-source-address`; `skip_validating_cert` освобождает от проверки только хосты,
  совпадающие с `hostname` этого фрагмента; записи `*` не учитываются.
  `skip_dst_ip` не действует; `p12` и `passphrase` управляются хостом и не читаются.
  Голые строки распознают только эти шесть ключей; ключи вроде `hostname-disabled` и `h2` читаются только внутри раздела `[mitm]`.
- ***Правила фильтрации*** `<тип>,<нагрузка>,<политика>[,параметры…]`. Читаемые типы: `host`,
  `host-suffix`, `host-keyword`, `host-wildcard`, `ip-cidr`, `ip6-cidr`,
  `geoip`, `ip-asn`, `user-agent`, соответствующие `DOMAIN` и подобным типам Surge;
  `final` не действует. Политика `proxy` читается как `PROXY`; остальное — как `[Rule]` Surge.
  Параметры `force-cellular`, `multi-interface`, `multi-interface-balance` и
  `via-interface` отбрасываются; остальные параметры — как в `[Rule]`.
- ***Перезаписи*** `<регулярное выражение URL> url <тип> …` или
  `<регулярное выражение URL> <регулярное выражение заголовков запроса> url-and-header <тип> …`
  (регулярное выражение заголовков может содержать пробелы; регулярное выражение URL — нет). Читаемые типы:
  `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` (без параметров);
  `302`, `307` (за ними одна цель);
  `request-header`, `response-header`, `request-body`, `response-body`
  (формы `<регулярное выражение> <тип> <замена>`, тип записывается ещё раз между двумя значениями; оба значения могут содержать пробелы);
  `jsonjq-request-body`, `jsonjq-response-body` (за ними выражение jq);
  `echo-response` (формы
  `<Content-Type>[\r\n<имя>: <значение>…] echo-response <файл>`,
  отвечает этим файлом как телом); `script-request-header`, `script-request-body`,
  `script-response-header`, `script-response-body`, `script-echo-response`,
  `script-analyze-echo-response` (за ними путь скрипта, берётся первое поле;
  те, что с `body`, ждут полное тело, а два вида `echo` читаются как скрипты запроса).
- ***Задачи*** `<выражение cron> <скрипт>[,tag=<имя>][,enabled=false][,img-url=<URL>]`;
  выражение cron состоит из пяти или шести полей, а скрипт должен содержать `.js` или `://`, чтобы распознаваться как задача;
  либо `event-network <скрипт>[,параметры…]` (событие изменения сети),
  `event-interaction <скрипт>[,параметры…]` (ручной запуск).
  Другие `event-…` не действуют. `enabled=false` не действует,
  `require-devices` делает строку недействительной, а `img-url` и неперечисленные параметры игнорируются.
  Время ожидания задач — 60 секунд.

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

Нечитаемые разделы и ключи — как в Surge; неперечисленные разделы не действуют, а
нераспознаваемые строки внутри разделов вроде `[rewrite_local]` не действуют.
