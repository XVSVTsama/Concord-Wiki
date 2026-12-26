# 正文重写 {#body-rewrite}

`[Body Rewrite]` 提供两类改写方式：用正则替换文本形式的正文，或者通过 jq 表达式处理 JSON 结构的请求与响应正文。

```text
[Body Rewrite]
http-request ^https?://example\.com/ value abc
http-response ^https?://example\.com/ documents Surge
http-response-jq ^https?://example\.com/ .headers |= with_entries(select(.key | test("^X-") | not))
```

## 正则重写 {#regex}

正则改写行以 `http-request` 或 `http-response` 开头，接下来是 URL 正则、第一条正文正则及其替换文本；同一行还可以继续追加若干组“正则—替换”对。替换文本中可用 `$1` 一类捕获组引用，正文正则的 `^`、`$` 以每一行作为匹配边界。

待改写的内容必须是合法 UTF-8 文本。多条命中的规则依照登记顺序依次应用；原文没有正文时也可以借助 `^$` 创建正文。模块提供的正文重写还要经过运行条件检查：正文以流式传输、属于 gRPC、资源紧张、编码条件不符，或者申请不到资源租约，都会跳过改写；全部条件满足后才真正逐行执行。

## jq 重写 {#jq}

`http-request-jq` 与 `http-response-jq` 的第三个参数为 jq 表达式。输入正文需要是 JSON；结果有三种回退：表达式没有输出时保持原正文且不提示，正文不是合法 JSON 时保持原正文并只写一条调试日志，表达式无效或执行失败时同样保留原正文并记录警告。

正文改写必须先把完整正文缓存下来，因此只对由 HTTP 引擎处理的请求生效；HTTPS 请求仍需提前在 MITM 中放行对应主机。模块里的行会并入配置 `mitm.body-rewrite`，排在配置自身的行后面，模块之间按加载顺序、模块内按书写顺序排列；模块完全没有这个段时配置保持不变。所有命中的行依次执行，后一行读到的是前一行修改后的结果。流程上正文重写发生在 HTTP 脚本之前，所以脚本拿到的是已经改写过的正文。