# script {#http-script}

`http.script` 在请求阶段或响应阶段运行 JavaScript。每项是一个映射，通过 `name` 关联 `script-providers` 中同名的脚本：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

## name {#script-name}

```yaml
      name: clean
```

类型：字符串，必填。它是脚本名，也是 `script-providers` 的键，脚本本体取自同名提供者的 `url`、`path` 或 `payload`；同一个 `name` 可以出现在多个条目中，分别绑定不同的 `match` 与 `type`。引用未声明的脚本名时，该脚本条目会被忽略。

## type {#script-type}

```yaml
      type: response
```

取值 `request` 或 `response`，必填。`request` 在请求发出前运行，`response` 在收到响应后、交给客户端之前运行；同一阶段按规则顺序只会运行第一条命中的脚本。

## match {#script-match}

```yaml
      match: ^https://api\.example\.com/
```

类型：URL 正则，必填。正则对完整 URL 做搜索匹配并区分大小写；`type: response` 匹配的是请求阶段处理完成后的最终上游 URL。

## require-body {#script-require-body}

```yaml
      require-body: true
```

类型：布尔，省略时 `false`。为 `true` 时会等完整正文到达后再运行，正文通过 `$request.body` 或 `$response.body` 提供；为 `false` 时不读取正文，脚本里也没有 `body`。`binary-mode` 与 `max-size` 只在需要读取正文时生效。正文超过上限、编码无法处理，或文本模式下内容无法作为文本读取（如 gRPC 或非 UTF-8）时，脚本会被跳过，消息按原样继续；读取正文的底层流程失败时会保留失败流，不能保证后续继续透传。

## binary-mode {#script-binary-mode}

```yaml
      binary-mode: true
```

类型：布尔，省略时 `false`。决定正文在脚本中的形式：`false` 时为字符串，`true` 时为 `Uint8Array`。

## max-size {#script-max-size}

```yaml
      max-size: 1048576
```

类型：整数，单位为字节。它限制脚本可读取的正文大小，只在 `require-body: true` 时生效：省略或写 `0` 时采用配置项 `limits.max-body-size`，写正数时以该值为上限且不超过 `limits.body-buffer`，写 `-1` 时使用完整的 `limits.body-buffer`。

## timeout {#script-timeout}

```yaml
      timeout: 10
```

类型：数字，单位为秒，可带小数。省略时使用默认的 5 秒；它限定一次脚本运行的时间，等待可用脚本执行槽的时间也计入其中，HTTP 类脚本的上限为 60 秒，超过时按 60 秒处理；定时脚本的上限见 [`cron` 的 `timeout`](cron.md#cron-timeout)。

## argument {#script-argument}

```yaml
      argument: "region=${args.region}"
```

类型：字符串，省略时脚本中不会定义 `$argument`。这是传给脚本的参数，脚本通过 `$argument` 读取；如果包含 `${args.<名>}`，会先按[填充规则](arguments.md#args-fill)展开，如示例在用户选择地区后会得到 `region=` 加上对应地区值。

## $done {#script-done}

请求脚本和响应脚本的 `$done` 返回形式随阶段而异：请求脚本可以修改 URL、请求头与请求体，也可以直接给出应答或中止流程；响应脚本可以修改状态码、响应头、响应体与尾部，也可以中止。完整说明见 [`$done` 返回结果](../../runtime-done.md#done-http-request)。当响应脚本的 `require-body` 为 `false` 时，如果 `$done` 返回了 `body`，这次交换会被结束。
