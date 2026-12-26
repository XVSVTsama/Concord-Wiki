---
description: "Concord MITM: script runtime API for $request, $response, $done, and global objects."
---

# Runtime API {#runtime}

Each script execution creates a fresh independent QuickJS runtime; variables attached to globals during this run are not retained into the next execution.

## $done {#runtime-done}

Calling `$done(...)` submits the result and ends this run; only the first call's result is taken.

## return {#runtime-return}

`return` is allowed directly at the top level of a script's source; code that fails to compile as an ordinary script only for that reason is executed as a function body.

- [Request and response objects](runtime-request-response.md)
- [$done](runtime-done.md)
- [Global objects](runtime-globals.md)
- [Quantumult X compatibility objects](runtime-quantumult-x.md)
