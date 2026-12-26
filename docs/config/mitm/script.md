---
description: "Concord MITM 脚本：脚本行参数、http-request/http-response/rule/dns/cron/event 类型与旧式行。"
---

# 脚本 {#script}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

脚本既可用于处理 HTTP 请求与响应，也支持规则、DNS、定时和事件等类型。示例中的 `clean.js` 从资源目录（主目录下的 `mitm/resources/`）读取。只有当目标主机出现在 [`hostname`](hostname.md#hostname) 中且设备信任 CA 时，HTTPS 脚本才能读到解密后的请求或响应内容。

## requires-body=true {#intro-requires-body-true}

打开 `requires-body` 时，脚本要等完整的正文读取完毕后才执行，并可在 `$response.body` 或 `$request.body` 中读取正文。

## requires-body=false {#intro-requires-body-false}

关闭 `requires-body`（默认值）时，响应头一到就运行脚本，此时 `$response.body`（以及请求脚本中的 `$request.body`）不会出现。

## $done {#intro-done}

```javascript
$done({})
```

脚本通过 `$done(...)` 提交处理结果。调用 `$done({})` 表示不修改内容，响应直接交给客户端。

## `clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js` {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### 名称省略 {#script-line-name-omitted}

等号左边的名称可以不写，此时自动取脚本路径中的文件名作为名称。

### 参数名大小写 {#script-line-parameter-case}

参数名与 `type` 一样都不区分大小写。

### 引号 {#script-line-quotes}

值中含空格或逗号时以引号括住整个值；引号、字符类或花括号内部的逗号不会被当作分隔符。

### 逗号分隔 {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### 同名参数 {#script-line-duplicate-parameters}

同一个参数重复出现时，后面的值覆盖前面的值，只有最后一次写入的值生效。

- [type](script-type.md)
- [脚本参数](script-argument.md)
- [匹配条件](script-pattern.md)
- [运行选项](script-body.md)
- [定时与标识](script-cron-event.md)
- [`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`](script-legacy.md)
