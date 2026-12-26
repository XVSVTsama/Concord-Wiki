---
description: "Concord MITM script parameters: requires-body, binary-body-mode, full-header-mode, and max-size."
---

# Runtime options

## requires-body {#requires-body}

Controls whether HTTP scripts read the complete body; default `false`.

#### true {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Runs the script after the complete body has been read; the body appears in `$request.body` or `$response.body`.

##### Content-Encoding {#requires-body-encoding}

If the body carries `Content-Encoding`, the script receives the decoded text; when the script does not change the body, the original compressed data and encoding header are sent as-is, while a changed body is sent uncompressed with the encoding header removed.

#### false {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Runs as soon as the headers arrive without reading the body, so neither `$request.body` nor `$response.body` appears.

### Value spellings {#requires-body-spellings}

These switches accept `true`, `1`, `yes`, `false`, `0`, and `no`, case-insensitively, and an empty value is equivalent to `false`. `binary-body-mode` and `full-header-mode` use the same set of spellings.

### Empty body {#requires-body-empty}

Even with `requires-body=true`, the `body` property still does not appear in the script when the body is empty.

## binary-body-mode {#binary-body-mode}

Determines how `body` is represented in HTTP scripts; default `false`. It affects the body passed in only when `requires-body=true`.

#### false {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` is passed as a string.

#### true {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` is passed as a `Uint8Array`, so bytes can be handled directly by index; a body returned through `$done` may also be an `ArrayBuffer` or a view of it.

### Quantumult X module lines {#binary-body-mode-quantumult-x}

In scripts for Quantumult X module lines, `body` is normally a string and becomes bytes for non-UTF-8 content; `bodyBytes` (an `ArrayBuffer`) is also provided.

## full-header-mode {#full-header-mode}

Determines the structure of `headers` in HTTP scripts; default `false`.

#### false {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` is a plain object whose keys are canonicalized header names, with multiple values for the same name joined into one string by `, `; reading, writing, and deleting by name are case-insensitive.

#### true {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` becomes an array of `{field, value}` entries sorted by header name, with each value of the same name in its own entry.

### headers returned by $done {#full-header-mode-done}

In either mode, the `headers` returned in `$done` may be written as an object or as an array of `{field, value}` entries.

### trailers {#full-header-mode-trailers}

Response trailers `trailers` follow the same format and appear only when the complete body has been read and trailers actually exist.

## max-size {#max-size}

Limits the size of the body the script can read, in bytes; defaults to `limits.max-body-size` and applies only to HTTP scripts with `requires-body=true`. When the limit is exceeded, the script does not run and the body continues to pass through unchanged.

#### 0 {#max-size-0}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

When the parameter is omitted or written as `0`, `limits.max-body-size` is used as the limit.

#### max-size=1048576 {#max-size-positive}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

A positive number is used as the limit, but it never exceeds `limits.body-buffer`.

#### -1 {#max-size-minus-1}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

Writing `-1` allows the whole `limits.body-buffer` to be used.

A body produced by a script through `$done` and sent with the message (including a directly constructed response) also occupies `limits.body-buffer` until it is actually sent. If the buffer quota is insufficient, this script run is treated as failed: the message is sent unchanged, and a request that a request script intended to answer directly is forwarded to the upstream server instead.
