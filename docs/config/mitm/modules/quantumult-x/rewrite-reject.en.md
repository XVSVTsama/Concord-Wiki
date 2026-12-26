---
description: "Concord MITM Quantumult X rewrite: the reject, reject-200, reject-img, reject-dict, and reject-array types."
---

# Reject actions

The `reject` types end the request in the URL rewrite stage with a locally generated response; the request never goes upstream; each type's arguments, status code, and body are as follows.

## `reject` {#reject}

```text
^https://ads\.example\.com/ url reject
```

### Arguments {#reject-params}

No arguments are accepted after the type name; extra text makes the line unreadable; the type name itself is required. `reject-200`, `reject-img`, `reject-dict`, and `reject-array` likewise take no arguments.

### `mitm.url-rewrite` {#reject-target}

It enters `mitm.url-rewrite`.

### Response {#reject-response}

On a match it responds directly with status 404 and an empty body, and sends nothing upstream.

### Later stages {#reject-later}

Map Local and the later request stages do not run.

### First match {#reject-first}

It matches in order with the other URL rewrites, and only the first matching rule runs; if an earlier URL rewrite has already matched, this line has no effect.

## `reject-200` {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### Arguments {#reject-200-params}

It takes no arguments; extra text makes the line unreadable.

### `mitm.url-rewrite` {#reject-200-target}

It enters `mitm.url-rewrite`.

### Response {#reject-200-response}

On a match it returns 200 with an empty body directly, without contacting upstream; otherwise as `reject`.

## `reject-img` {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### Arguments {#reject-img-params}

It takes no arguments; extra text makes the line unreadable.

### `mitm.url-rewrite` {#reject-img-target}

It enters `mitm.url-rewrite`.

### Response {#reject-img-response}

On a match it returns 200 with a 1×1 GIF, `Content-Type` is `image/gif`, without contacting upstream; otherwise as `reject`.

## `reject-dict` {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### Arguments {#reject-dict-params}

It takes no arguments; extra text makes the line unreadable.

### `mitm.url-rewrite` {#reject-dict-target}

It enters `mitm.url-rewrite`.

### Response {#reject-dict-response}

On a match it returns 200 with body `{}`, `Content-Type` is `application/json`, without contacting upstream; otherwise as `reject`.

## `reject-array` {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### Arguments {#reject-array-params}

It takes no arguments; extra text makes the line unreadable.

### `mitm.url-rewrite` {#reject-array-target}

It enters `mitm.url-rewrite`.

### Response {#reject-array-response}

On a match it returns 200 with body `[]`, `Content-Type` is `application/json`, without contacting upstream; otherwise as `reject`.
