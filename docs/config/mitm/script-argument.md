---
description: "Concord MITM 脚本参数：script-path、timeout、argument 与 argument-json。"
---

# 脚本参数

## script-path {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

必填参数，指出该行执行时读取的脚本文件位置，路径相对于资源目录（主目录下的 `mitm/resources/`）。写在模块中时可以在这里直接给出远程 URL，处理方式见[模块](modules/index.md)。

## timeout {#timeout}

单次脚本运行的超时时间，单位为秒，允许正的小数，默认 `5` 秒。所有脚本类型都受该限制约束：HTTP 类、`rule` 和 `dns` 最多 `60` 秒，`cron`、`event` 和 `generic` 最多 `3600` 秒，超出部分会被截到对应上限；运行前等待并发名额的时间也计入超时。

#### http-request {#timeout-http-request}

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### http-response {#timeout-http-response}

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### rule {#timeout-rule}

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### dns {#timeout-dns}

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### cron {#timeout-cron}

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### event {#timeout-event}

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### generic {#timeout-generic}

```text
a = type=generic,timeout=3600,script-path=a.js
```

## argument {#argument}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

向脚本传递一个字符串参数，脚本通过 `$argument` 取得该值。

## argument-json {#argument-json}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

以 JSON 形式向脚本传递参数，解析后的值放在 `$argument` 中。

### 类型 {#argument-json-types}

`$argument` 会保留 JSON 对应的数据类型，可以是对象、数组、数字、布尔值或字符串。

### 与 argument 都写 {#argument-json-with-argument}

同时写 `argument` 与 `argument-json` 时，以 `argument-json` 解析出的值为准。

### argument-json=null {#argument-json-null}

当 `argument-json=null` 时，脚本中不会定义 `$argument`。
