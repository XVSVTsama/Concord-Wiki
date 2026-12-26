---
description: "Concord MITM Quantumult X 重写：echo-response 类型。"
---

# `echo-response` {#echo-response}

`echo-response` 用本地文件作为正文直接应答，状态码固定 200，并可携带自定义的内容类型与应答头。

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### 应答头第一段 {#echo-response-first}

类型名之后的应答头文本中，第一段就是 `Content-Type`。

### 其余应答头段 {#echo-response-rest}

其余各段以字面的 `\r\n` 分隔，每段写成 `名: 值`；同名头部可以写多段，应答中全部保留。

### 文件 {#echo-response-file}

最后一个字段是承载正文的文件，可以写模块附件中的相对路径，也可以写远程 URL。

### 省略时 {#echo-response-omitted}

内容类型段与文件都必须给出，其余应答头可以省略；文件缺失或没有对应附件时该行会被忽略。

### `mitm.map-local` {#echo-response-target}

这一行进入 `mitm.map-local`，与 Map Local 行共同决定本地应答。

### 应答 {#echo-response-response}

命中后直接以该文件内容为正文应答，状态码为 200，请求不发往上游。

### `Content-Type` {#echo-response-content-type}

应答的内容类型直接取第一段文本，即使为空也会作为该头发送，不会按文件扩展名重新推断。

### 第一条命中 {#echo-response-first-match}

Map Local 只执行第一条命中的行；如果前面的 URL 重写已经改了 URL，则按改写后的 URL 判断是否命中；URL 重写直接应答时不会走到 Map Local。
