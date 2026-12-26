---
description: "Concord MITM: rewrite line request-body-mock sends fixed data upstream as the request body."
---

# request-body-mock {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

## Parameters {#request-body-mock-parameters}

Each rule accepts the same parameters as [`map-local`](map-local.md#map-local), except that `status-code` cannot be written here because no response is generated.

## First match {#request-body-mock-first-match}

Likewise, only the first matching rule applies: the data supplied by the rule is sent upstream as the new request body, and is written even if the original request itself had no body.

## Request headers sent upstream {#request-body-mock-upstream-headers}

Headers given in `header` replace request headers of the same name; if `header` does not specify `Content-Type`, the request uses the default type corresponding to `data-type` (overriding any existing type).

### Headers no longer present {#request-body-mock-removed-headers}

`Content-Encoding`, `Transfer-Encoding`, and `Trailer` are removed and no longer sent with the request; `Content-Length` is reset to the actual length of the new body.

## Later stages {#request-body-mock-later-stages}

The request body rewrites and request scripts that run subsequently all see the replaced new body.
