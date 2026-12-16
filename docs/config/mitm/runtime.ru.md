---
description: "API времени выполнения скриптов MITM в Concord: $request, $response, $done и глобальные объекты."
---

# <span class="concord-new-title">API времени выполнения</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#runtime}

Глобальные переменные, установленные в одном запуске, не появляются в следующем запуске.

## <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` даёт результат и завершает запуск.

## <span class="concord-new-field">return</span> {#runtime-return}

`return` можно писать на верхнем уровне скрипта.

- [$request и $response](runtime-request-response.md)
- [$done](runtime-done.md)
- [$script / $environment / $argument / console / $persistentStore / $notification.post / $httpClient / $utils.ungzip / URL / TextEncoder / btoa / atob](runtime-globals.md)
- [Объекты совместимости Quantumult X](runtime-quantumult-x.md)
