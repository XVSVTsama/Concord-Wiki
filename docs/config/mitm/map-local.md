---
description: "Concord MITM 重写行 map-local：以固定数据响应匹配的 URL，请求不发往上游。"
---

# map-local {#map-local}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

命中的第一条规则决定应答，请求不会发往上游服务器。

`key=value` 参数出现顺序不限，参数名按不区分大小写的方式比较。

## 同一参数出现多次 {#map-local-duplicate-parameter}

重复给出同一个参数时，后面的值会覆盖前面的值，最终取最后一个。

## data-type {#data-type}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

支持的取值为 `text`、`json`、`base64`、`tiny-gif`、`file`，必须全部小写；不写该参数时默认为 `file`。

### text {#data-type-text}

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

将 `data` 中的文本直接作为正文返回；未在 `header` 指定类型时，`Content-Type` 默认为 `text/plain; charset=utf-8`。

### json {#data-type-json}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

正文同样直接采用 `data` 文本，不额外解析或格式化；默认 `Content-Type` 为 `application/json`。

### base64 {#data-type-base64}

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

`data` 按 Base64 解码后作为二进制正文返回；默认 `Content-Type` 为 `application/octet-stream`。

### tiny-gif {#data-type-tiny-gif}

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

固定返回一个 1×1 的 GIF，`data` 写了也不会改变结果；默认 `Content-Type` 为 `image/gif`。

### file {#data-type-file}

```text
^https://cdn\.example\.com/app\.js data=app.js
```

`data` 表示文件在资源目录（主目录下的 `mitm/resources/`）中的名称，读取该文件作为应答正文。

默认 `Content-Type` 根据扩展名推导，未识别的扩展名回退为 `application/octet-stream`。

可按扩展名推导类型的扩展名包括：`avif`、`css`、`gif`、`htm`、`html`、`jpeg`、`jpg`、`js`、`mjs`、`json`、`pdf`、`png`、`svg`、`wasm`、`webp`、`xml`、`txt`。

## data {#data}

应答正文的数据，具体含义取决于 `data-type`。选择 `tiny-gif` 时该参数不参与应答且可以省略；其他类型下默认按空字符串处理。

## status-code {#status-code}

应答状态码，允许 200 到 999 的整数，默认 200。

## header {#map-local-header}

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

指定额外的应答头部。若这里没有提供 `Content-Type`，就使用 `data-type` 对应的默认值。参数值中出现 `:` 时按 `|` 分段，每段写一条 `Name: value`；不含 `:` 时则把整段值当作 Base64，解码后按换行拆成多条头部。同名头部可以重复出现，这些值都会保留在应答里。
