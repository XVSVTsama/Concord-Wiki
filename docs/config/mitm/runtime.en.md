---
description: "Concord MITM script runtime API: $request, $response, $done, and global objects."
---

# <span class="concord-new-title">Runtime API</span> <span class="concord-new-badge">✦ New in Concord</span> {#runtime}

Global variables set in one run do not appear in the next run.

## <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` gives the result and ends the run.

## <span class="concord-new-field">return</span> {#runtime-return}

`return` may be written at the top level of a script.

- [$request and $response](runtime-request-response.md)
- [$done](runtime-done.md)
- [$script / $environment / $argument / console / $persistentStore / $notification.post / $httpClient / $utils.ungzip / URL / TextEncoder / btoa / atob](runtime-globals.md)
- [Quantumult X compatibility objects](runtime-quantumult-x.md)
