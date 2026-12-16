---
description: "Concord MITM Quantumult X rewrite: the 302 and 307 types."
---

# <span class="concord-new-title">`302` / `307`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-title">`302`</span> {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### <span class="concord-new-title">Target</span> {#302-target-value}

The value is one target, containing no spaces; the target is required; there is no default target.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#302-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#302-response}

On a match it answers 302 with an empty body.

### <span class="concord-new-title">`Location`</span> {#302-location}

`Location` is the result of replacing the part of the URL the regex matched with the target; the unmatched parts before and after are kept.

### <span class="concord-new-title">Capture groups</span> {#302-capture}

The target may reference capture groups, as `$1` above.

### <span class="concord-new-title">Later stages</span> {#302-later}

The request does not go upstream; Map Local and the later stages do not run.

## <span class="concord-new-title">`307`</span> {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### <span class="concord-new-title">Target</span> {#307-target-value}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#307-target}

### <span class="concord-new-title">Response</span> {#307-response}

On a match it answers 307; otherwise as `302`.
