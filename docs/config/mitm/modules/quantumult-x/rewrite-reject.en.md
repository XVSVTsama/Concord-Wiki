---
description: "Concord MITM Quantumult X rewrite: the reject, reject-200, reject-img, reject-dict, and reject-array types."
---

# <span class="concord-new-title">`reject` / `reject-200` / `reject-img` / `reject-dict` / `reject-array`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-title">`reject`</span> {#reject}

```text
^https://ads\.example\.com/ url reject
```

### <span class="concord-new-title">Parameters</span> {#reject-params}

No parameters, and the type is required; the same holds for `reject-200`, `reject-img`, `reject-dict`, and `reject-array`.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#reject-response}

On a match it answers directly with an empty 404 response; it does not go upstream.

### <span class="concord-new-title">Later stages</span> {#reject-later}

Map Local and the later stages do not run.

### <span class="concord-new-title">First match</span> {#reject-first}

## <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### <span class="concord-new-title">Parameters</span> {#reject-200-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-200-target}

### <span class="concord-new-title">Response</span> {#reject-200-response}

On a match it answers directly with an empty 200 response and does not go upstream; otherwise as `reject`.

## <span class="concord-new-title">`reject-img`</span> {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### <span class="concord-new-title">Parameters</span> {#reject-img-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-img-target}

### <span class="concord-new-title">Response</span> {#reject-img-response}

On a match it answers 200 with a 1×1 GIF, `Content-Type: image/gif`; it does not go upstream; otherwise as `reject`.

## <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Parameters</span> {#reject-dict-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-dict-target}

### <span class="concord-new-title">Response</span> {#reject-dict-response}

On a match it answers 200 with `{}`, `Content-Type: application/json`; it does not go upstream; otherwise as `reject`.

## <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### <span class="concord-new-title">Parameters</span> {#reject-array-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-array-target}

### <span class="concord-new-title">Response</span> {#reject-array-response}

On a match it answers 200 with `[]`, `Content-Type: application/json`; it does not go upstream; otherwise as `reject`.
