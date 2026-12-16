---
description: "Concord MITM 重写行 map-local：以固定数据响应匹配的 URL，请求不发往上游。"
---

# <span class="concord-new-title">map-local</span> <span class="concord-new-badge">✦ Concord 新增</span> {#map-local}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

只执行第一条命中的行，请求不发往上游。

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

## <span class="concord-new-field">参数形式</span> {#map-local-parameter-form}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

参数顺序任意，参数名不区分大小写。

## <span class="concord-new-field">同一参数出现多次</span> {#map-local-duplicate-parameter}

同一参数出现多次时，最终生效的是最后一个。

## <span class="concord-new-field">data-type</span> {#data-type}

`text`、`json`、`base64`、`tiny-gif`、`file`，只认小写；缺省 `file`

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">text</span> {#data-type-text}

文本正文原样应答。缺省 `Content-Type`：`text/plain; charset=utf-8`。

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

### <span class="concord-new-field">json</span> {#data-type-json}

文本正文原样应答。缺省 `Content-Type`：`application/json`。

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">base64</span> {#data-type-base64}

base64 编码的正文，解码后应答。缺省 `Content-Type`：`application/octet-stream`。

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

### <span class="concord-new-field">tiny-gif</span> {#data-type-tiny-gif}

`data` 不影响应答，固定应答 1×1 GIF。缺省 `Content-Type`：`image/gif`。

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

### <span class="concord-new-field">file</span> {#data-type-file}

资源目录（主目录下 `mitm/resources/`）中的文件名。缺省 `Content-Type`：随扩展名而定，其他扩展名为 `application/octet-stream`。

```text
^https://cdn\.example\.com/app\.js data=app.js
```

按扩展名确定的缺省 `Content-Type` 覆盖以下扩展名：

- `avif`
- `css`
- `gif`
- `htm`、`html`
- `jpeg`、`jpg`
- `js`、`mjs`
- `json`
- `pdf`
- `png`
- `svg`
- `wasm`
- `webp`
- `xml`
- `txt`

## <span class="concord-new-field">data</span> {#data}

正文数据，含义随 `data-type` 而定。`tiny-gif` 时该参数不影响应答，可省略；其余缺省为空

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

## <span class="concord-new-field">status-code</span> {#status-code}

200–999 的整数，缺省 200

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

## <span class="concord-new-field">header</span> {#map-local-header}

应答头部。未给出 `Content-Type` 时，用 `data-type` 的缺省值

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
```

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="Name: value|Name2: value2"
```

值含 `:` 时，`|` 分隔的每一段成为一个应答头部。

```text
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

值不含 `:` 时，base64 解码结果的每一行成为一个应答头部。

同名头部可出现多条，应答中全部保留。

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```
