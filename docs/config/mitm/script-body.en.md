---
description: "Concord MITM script parameters: requires-body, binary-body-mode, full-header-mode, and max-size."
---

# <span class="concord-new-title">requires-body / binary-body-mode / full-header-mode / max-size</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">requires-body</span> {#requires-body}

How HTTP scripts read the body, default `false`.

#### <span class="concord-new-field">true</span> {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Runs after the body has been read completely. The body is in `$request.body` or `$response.body`.

##### <span class="concord-new-field">Content-Encoding</span> {#requires-body-encoding}

When the body carries `Content-Encoding`, the script reads the decoded body. When the script does not change the body, the original encoding is sent as-is.

#### <span class="concord-new-field">false</span> {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Runs as soon as the head arrives. `$request.body` and `$response.body` do not appear.

### <span class="concord-new-field">Value spellings</span> {#requires-body-spellings}

`true`, `1`, `yes`, `false`, `0`, `no`. The spellings above are case-insensitive, and an empty value is `false`. `binary-body-mode` and `full-header-mode` work the same way.

### <span class="concord-new-field">Empty body</span> {#requires-body-empty}

When the body is empty, the `body` property does not appear even with `true`.

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

The form of `body` in HTTP scripts, default `false`. Used together with `requires-body=true`, `body` takes the forms below.

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` is a string.

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` is an `ArrayBuffer`, read with `new Uint8Array($response.body)`. A returned body may also be an `ArrayBuffer` or a view of one.

### <span class="concord-new-field">Quantumult X module lines</span> {#binary-body-mode-quantumult-x}

In Quantumult X module lines, `body` is a string, or bytes when not UTF-8. There is also `bodyBytes` (an `ArrayBuffer`).

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

The form of `headers` in HTTP scripts, default `false`.

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` is an object keyed by canonical header names, with repeated values joined by `, `. Reading and writing by name is case-insensitive.

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` is an array of `{field, value}` entries sorted by name. Repeated values each take one entry.

### <span class="concord-new-field">headers returned by $done</span> {#full-header-mode-done}

In both forms, `headers` returned by `$done` may be written as an object or an entry array.

### <span class="concord-new-field">trailers</span> {#full-header-mode-trailers}

Response `trailers` take the same form. They appear when the complete body was read and they exist.

## <span class="concord-new-field">max-size</span> {#max-size}

The upper limit of the body the script can read, in bytes, with `limits.max-body-size` as its default value. For HTTP types, and effective with `requires-body=true`.

#### <span class="concord-new-field">0</span> {#max-size-0}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

Unwritten or `0`: the limit is `limits.max-body-size`.

#### <span class="concord-new-field">max-size=1048576</span> {#max-size-positive}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

A positive number: that value is the limit, but no more than `limits.body-buffer`.

#### <span class="concord-new-field">-1</span> {#max-size-minus-1}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

`-1`: the full `limits.body-buffer`.
