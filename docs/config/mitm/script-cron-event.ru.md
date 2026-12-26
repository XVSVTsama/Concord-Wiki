---
description: "Параметры скриптов MITM в Concord: cronexp, event-name и tag."
---

# Расписание и идентификаторы

## cronexp {#cronexp}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0 0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0,30 9-17 * * mon-fri",script-path=daily.js
daily = type=cron,cronexp="*/15 * * * *",script-path=daily.js
daily = type=cron,cronexp="0 9 ? * mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * jan mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 0",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 7",script-path=daily.js
daily = type=cron,cronexp="0 9 1 * mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

Выражение расписания запуска для скриптов `cron`, обязательное. Стандартная запись содержит пять полей: минута, час, день, месяц, день недели; при шести полях первое поле обозначает секунды. Каждое поле поддерживает `*`, `?`, одно значение, список через запятую, диапазон `a-b` и `/шаг`. Для месяцев можно использовать английские сокращения от `jan` до `dec`, для дней недели — от `sun` до `sat`; при этом `0` и `7` оба обозначают воскресенье. Если и день, и день недели заданы не подстановочными условиями, запуск происходит при совпадении любого из них. Всё время вычисляется в локальном часовом поясе устройства.

## event-name {#event-name}

Скрипт `event` должен указывать `event-name`; доступные события включают `network-changed`, `engine-started` и `profile-reloaded`.

## tag {#tag}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

Устаревшая строка скрипта задаёт имя скрипта с помощью `tag`.

### Именованные строки {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### Устаревшая строка без tag {#tag-legacy-omitted}

Если `tag` опущен, имя определяется типом скрипта: типы HTTP, `cron` и `event` берут непосредственно имя файла скрипта; `generic`, `rule` и `dns` берут значение после ключевого слова типа, а если такого значения нет, также возвращаются к имени файла скрипта.

#### http-request {#tag-legacy-http-request}

#### http-response {#tag-legacy-http-response}

#### cron {#tag-legacy-cron}

#### event {#tag-legacy-event}

#### generic {#tag-legacy-generic}

#### rule {#tag-legacy-rule}

#### dns {#tag-legacy-dns}
