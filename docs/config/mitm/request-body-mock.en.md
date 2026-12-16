---
description: "Concord MITM rewrite line request-body-mock: send fixed data upstream as the request body."
---

# <span class="concord-new-title">request-body-mock</span> <span class="concord-new-badge">✦ New in Concord</span> {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

## <span class="concord-new-field">Parameters</span> {#request-body-mock-parameters}

The parameters are the same as [`map-local`](map-local.md#map-local). The parameter set does not include `status-code`.

## <span class="concord-new-field">First match</span> {#request-body-mock-first-match}

Only the first matching line runs. Its data is sent upstream as the request body, including for requests that originally had no body.

## <span class="concord-new-field">Request head sent upstream</span> {#request-body-mock-upstream-headers}

Headers given by `header` replace original request headers of the same name. When no `Content-Type` is given, the request carries the `data-type` default.

### <span class="concord-new-field">Headers no longer present</span> {#request-body-mock-removed-headers}

- `Content-Encoding`
- `Transfer-Encoding`
- `Trailer`

The headers above are no longer present. The length matches the new body.

## <span class="concord-new-field">Later stages</span> {#request-body-mock-later-stages}

The request body rewrite and request scripts after it see the replaced body.
