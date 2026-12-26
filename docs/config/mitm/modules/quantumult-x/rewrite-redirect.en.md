---
description: "Concord MITM Quantumult X rewrite: the 302 and 307 types."
---

# Redirects

The `302` and `307` types return a redirect response directly at the URL rewrite stage, without sending a request to the original target.

## `302` {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### Target {#302-target-value}

A target string must follow the type; the target cannot contain whitespace, and there is no default target.

### `mitm.url-rewrite` {#302-target}

The line enters `mitm.url-rewrite`, and takes its place among the other URL rewrites, which run the first matching rule in list order.

### Response {#302-response}

On a match it returns 302 directly with an empty body, without sending a request to the original target.

### `Location` {#302-location}

The `Location` value is the result of replacing the part of the URL matched by the URL regex with the target string; the unmatched parts before and after are kept as they are.

### Capture groups {#302-capture}

The target string may use `$1` and so on to reference capture groups of the URL regex, as the example above rewrites the address.

### Later stages {#302-later}

The request is not sent upstream, and Map Local and the later stages do not run.

## `307` {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### Target {#307-target-value}

The target is required and cannot contain whitespace, written the same way as for `302`.

### `mitm.url-rewrite` {#307-target}

It likewise enters `mitm.url-rewrite`.

### Response {#307-response}

On a match it returns 307; otherwise it behaves as `302`.
