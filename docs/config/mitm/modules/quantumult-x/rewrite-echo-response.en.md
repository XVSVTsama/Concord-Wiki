---
description: "Concord MITM Quantumult X rewrite: the echo-response type."
---

# `echo-response` {#echo-response}

`echo-response` answers directly with a local file as the body, with a fixed status code 200, and can carry a custom content type and response headers.

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### First response header segment {#echo-response-first}

In the response header text after the type name, the first segment is the `Content-Type`.

### Further response header segments {#echo-response-rest}

The remaining segments are separated by literal `\r\n`, each written as `name: value`; the same header name may be written in multiple segments, and all are kept in the response.

### File {#echo-response-file}

The last field is the file carrying the body; it can be a relative path to a module attachment or a remote URL.

### When omitted {#echo-response-omitted}

The content type segment and the file must both be given; other response headers may be omitted; if the file is missing or has no corresponding attachment, the line is ignored.

### `mitm.map-local` {#echo-response-target}

This line enters `mitm.map-local`, and together with Map Local lines decides the local response.

### Response {#echo-response-response}

On a match it answers directly with that file's content as the body, status 200, and the request is not sent upstream.

### `Content-Type` {#echo-response-content-type}

The response content type is taken directly from the first segment text; even if empty it is sent as that header, and it is not re-inferred from the file extension.

### First match {#echo-response-first-match}

Map Local executes only the first matching line; if an earlier URL rewrite has already changed the URL, the match is judged on the rewritten URL; when a URL rewrite answers directly, execution does not reach Map Local.
