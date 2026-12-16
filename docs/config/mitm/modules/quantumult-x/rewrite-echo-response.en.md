---
description: "Concord MITM Quantumult X rewrite: the echo-response type."
---

# <span class="concord-new-title">`echo-response`</span> <span class="concord-new-badge">✦ New in Concord</span> {#echo-response}

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### <span class="concord-new-title">First header segment</span> {#echo-response-first}

The first header segment is the Content-Type.

### <span class="concord-new-title">Further header segments</span> {#echo-response-rest}

Each following segment, separated by a literal `\r\n`, is `<name>: <value>`; a name may appear in several segments, all kept in the response.

### <span class="concord-new-title">File</span> {#echo-response-file}

The file is a relative path (a module attachment) or a URL.

### <span class="concord-new-title">When omitted</span> {#echo-response-omitted}

The Content-Type segment and the file are required; the other response headers may be omitted.

### <span class="concord-new-title">`mitm.map-local`</span> {#echo-response-target}

It lands in `mitm.map-local`.

### <span class="concord-new-title">Response</span> {#echo-response-response}

On a match it answers directly with that file as the body, status 200; the request does not go upstream.

### <span class="concord-new-title">`Content-Type`</span> {#echo-response-content-type}

### <span class="concord-new-title">First match</span> {#echo-response-first-match}
