---
description: "Concord MITM 脚本参数：requires-body、binary-body-mode、full-header-mode 与 max-size。"
---

# <span class="concord-new-title">requires-body / binary-body-mode / full-header-mode / max-size</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">requires-body</span> {#requires-body}

HTTP 类脚本的正文读取形式，默认 `false`。

#### <span class="concord-new-field">true</span> {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

等正文读完再运行。正文在 `$request.body` 或 `$response.body`。

##### <span class="concord-new-field">Content-Encoding</span> {#requires-body-encoding}

正文带 `Content-Encoding` 时，脚本读到的是解码后的正文。脚本未改动正文时，原编码原样发出。

#### <span class="concord-new-field">false</span> {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

头部到达即运行。`$request.body` 与 `$response.body` 不出现。

### <span class="concord-new-field">取值写法</span> {#requires-body-spellings}

`true`、`1`、`yes`、`false`、`0`、`no`。以上写法不区分大小写，写空为 `false`。`binary-body-mode` 与 `full-header-mode` 同此。

### <span class="concord-new-field">正文为空</span> {#requires-body-empty}

正文为空时，即使写了 `true`，`body` 属性也不出现。

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

HTTP 类脚本中 `body` 的形式，默认 `false`。与 `requires-body=true` 同用时，`body` 取下述形式。

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` 是字符串。

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` 是 `ArrayBuffer`，用 `new Uint8Array($response.body)` 读取。返回正文也可给 `ArrayBuffer` 或其视图。

### <span class="concord-new-field">Quantumult X 模块行</span> {#binary-body-mode-quantumult-x}

Quantumult X 模块行中，`body` 是字符串，非 UTF-8 时为字节。另有 `bodyBytes`（`ArrayBuffer`）。

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

HTTP 类脚本中 `headers` 的形式，默认 `false`。

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` 是对象，键为规范形式的头部名，同名多值以 `, ` 连接。按名称读写不区分大小写。

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` 是 `{field, value}` 条目数组，按名称排序。同名多值各占一条。

### <span class="concord-new-field">$done 返回的 headers</span> {#full-header-mode-done}

两种形式下，`$done` 返回的 `headers` 都可写对象或条目数组。

### <span class="concord-new-field">trailers</span> {#full-header-mode-trailers}

响应尾部 `trailers` 同此形式。读过完整正文且存在时出现。

## <span class="concord-new-field">max-size</span> {#max-size}

脚本可读正文的上限，单位字节，默认值为 `limits.max-body-size`。用于 HTTP 类，且在 `requires-body=true` 时起作用。

#### <span class="concord-new-field">0</span> {#max-size-0}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

不写或写 `0`：上限为 `limits.max-body-size`。

#### <span class="concord-new-field">max-size=1048576</span> {#max-size-positive}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

写正数：以该值为上限，但不超过 `limits.body-buffer`。

#### <span class="concord-new-field">-1</span> {#max-size-minus-1}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

写 `-1`：取满 `limits.body-buffer`。
