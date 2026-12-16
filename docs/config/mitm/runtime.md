---
description: "Concord MITM 脚本运行时 API：$request、$response、$done 与全局对象。"
---

# <span class="concord-new-title">运行时 API</span> <span class="concord-new-badge">✦ Concord 新增</span> {#runtime}

一次运行中设置的全局变量在下一次运行中不出现。

## <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` 给出结果并结束本次运行。

## <span class="concord-new-field">return</span> {#runtime-return}

脚本顶层可写 `return`。

- [$request 与 $response](runtime-request-response.md)
- [$done](runtime-done.md)
- [$script / $environment / $argument / console / $persistentStore / $notification.post / $httpClient / $utils.ungzip / URL / TextEncoder / btoa / atob](runtime-globals.md)
- [Quantumult X 兼容对象](runtime-quantumult-x.md)
