---
description: "Concord MITM 脚本参数：requires-body、binary-body-mode、full-header-mode 与 max-size。"
---

# 运行选项

## requires-body {#requires-body}

控制 HTTP 类脚本是否读取完整正文，默认 `false`。

#### true {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

等完整正文读完后再执行脚本，正文出现在 `$request.body` 或 `$response.body` 中。

##### Content-Encoding {#requires-body-encoding}

如果正文带有 `Content-Encoding`，脚本拿到的是解码后的文本；脚本没有改动正文时，原始压缩数据和编码头原样发出，改动过则去掉编码头按未压缩发送。

#### false {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

头部一到就运行，不读取正文，因此 `$request.body` 和 `$response.body` 都不会出现。

### 取值写法 {#requires-body-spellings}

这些开关接受 `true`、`1`、`yes`、`false`、`0`、`no`，大小写不敏感，留空等价于 `false`。`binary-body-mode` 与 `full-header-mode` 使用同一套写法。

### 正文为空 {#requires-body-empty}

即使打开了 `requires-body=true`，只要正文为空，脚本里的 `body` 属性依然不会出现。

## binary-body-mode {#binary-body-mode}

决定 HTTP 类脚本中 `body` 的表示方式，默认 `false`；只在 `requires-body=true` 时真正影响传入的正文。

#### false {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` 以字符串形式传入。

#### true {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` 以 `Uint8Array` 传入，可直接按下标处理字节；通过 `$done` 返回正文时也可以交给 `ArrayBuffer` 或它的视图。

### Quantumult X 模块行 {#binary-body-mode-quantumult-x}

在 Quantumult X 模块行对应的脚本中，`body` 通常是字符串，遇到非 UTF-8 内容时变为字节；同时还会提供 `bodyBytes`（`ArrayBuffer`）。

## full-header-mode {#full-header-mode}

决定 HTTP 类脚本里 `headers` 的表示结构，默认 `false`。

#### false {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` 是普通对象，键使用规范化后的头部名，同名多个值用 `, ` 拼接成一个字符串；按名称读取、写入或删除时都不区分大小写。

#### true {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` 变为 `{field, value}` 条目数组，按头部名称排序，每个同名值单独占一条记录。

### $done 返回的 headers {#full-header-mode-done}

无论当前是哪种模式，`$done` 里回传的 `headers` 都可以写成对象或 `{field, value}` 数组。

### trailers {#full-header-mode-trailers}

响应的尾部头部 `trailers` 也遵循同样的格式，只有在完整正文读完且确实存在尾部头部时才会出现。

## max-size {#max-size}

限制脚本可读取的正文大小，单位为字节，默认取 `limits.max-body-size`，仅对开启了 `requires-body=true` 的 HTTP 类脚本有效。超过上限时脚本不会执行，正文按原样继续传递。

#### 0 {#max-size-0}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

不写该参数或写成 `0` 时，使用 `limits.max-body-size` 作为上限。

#### max-size=1048576 {#max-size-positive}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

写成正数时，以该数值为上限，但不会超过 `limits.body-buffer`。

#### -1 {#max-size-minus-1}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

写成 `-1` 时会允许使用整个 `limits.body-buffer`。

脚本用 `$done` 产生并随消息发出的正文（包括直接构造的应答）在真正发送前同样要占用 `limits.body-buffer`。如果缓冲额度不够，本次脚本运行按失败处理：消息保持原样发送，请求脚本原本想直接应答的请求改为转发给上游。
