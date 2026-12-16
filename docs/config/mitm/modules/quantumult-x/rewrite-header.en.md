---
description: "Concord MITM Quantumult X rewrite: the request-header and response-header types."
---

# <span class="concord-new-title">`request-header` / `response-header`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-title">`request-header`</span> {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### <span class="concord-new-title">Spaces</span> {#request-header-spaces}

Both may contain spaces; the regex is the text before the first `request-header ` separator.

### <span class="concord-new-title">When omitted</span> {#request-header-omitted}

The regex is required; the replacement may be empty, deleting the matched text.

### <span class="concord-new-title">Request direction of `mitm.header-rewrite`</span> {#request-header-target}

It lands in the request direction of `mitm.header-rewrite`; it runs at the request-header rewrite stage, before URL rewrite.

### <span class="concord-new-title">Replacement scope</span> {#request-header-scope}

The regex replaces over the whole request-header text, request line and all headers; every match is replaced, and the replacement may reference capture groups.

### <span class="concord-new-title">What can change</span> {#request-header-changes}

Method, path, and headers can change this way; the target host stays the original one.

### <span class="concord-new-title">Run order</span> {#request-header-order}

## <span class="concord-new-title">`response-header`</span> {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### <span class="concord-new-title">Spaces</span> {#response-header-spaces}

### <span class="concord-new-title">When omitted</span> {#response-header-omitted}

### <span class="concord-new-title">Response direction of `mitm.header-rewrite`</span> {#response-header-target}

It lands in the response direction of `mitm.header-rewrite`; it runs at the response-header rewrite stage, before response-body rewrite; the regex and replacement may contain spaces, and the replacement may be empty.

### <span class="concord-new-title">Replacement scope</span> {#response-header-scope}

The regex replaces over the whole response-header text, status line and all headers; every match is replaced, and the replacement may reference capture groups.

### <span class="concord-new-title">What can change</span> {#response-header-changes}

Status code and headers can change this way.

### <span class="concord-new-title">Run order</span> {#response-header-order}
