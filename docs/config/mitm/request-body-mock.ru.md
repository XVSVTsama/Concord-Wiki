---
description: "MITM в Concord: строка перезаписи request-body-mock отправляет фиксированные данные наверх в качестве тела запроса."
---

# request-body-mock {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

## Параметры {#request-body-mock-parameters}

Каждое правило принимает те же параметры, что и [`map-local`](map-local.md#map-local), с единственным отличием: нельзя указать `status-code`, поскольку ответ здесь не формируется.

## Первое совпадение {#request-body-mock-first-match}

Точно так же применяется только первое совпавшее правило: данные из правила отправляются наверх как новое тело запроса, причём тело записывается, даже если у исходного запроса его не было.

## Заголовки запроса, отправляемого наверх {#request-body-mock-upstream-headers}

Заголовки, указанные в `header`, заменяют одноимённые заголовки исходного запроса; если в `header` не указан `Content-Type`, запрос использует тип по умолчанию для `data-type` (перекрывая исходный тип).

### Заголовки, которых больше нет {#request-body-mock-removed-headers}

`Content-Encoding`, `Transfer-Encoding` и `Trailer` удаляются и больше не отправляются с запросом; `Content-Length` задаётся заново по фактической длине нового тела.

## Последующие этапы {#request-body-mock-later-stages}

Перезапись тела запроса и скрипты запроса, выполняемые после этого, видят уже заменённое новое тело.
