# <span class="concord-new-title">script</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-script}

每项是一个映射，`name` 对应
[`script-providers`](script-providers.md#script-providers) 中同名项的脚本本体：

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

## <span class="concord-new-field">name</span> {#script-name}

类型：字符串，必填。

```yaml
      name: clean
```

`name` 是脚本名，也是 `script-providers` 的键：该项运行的脚本本体取同名项的 `url`、`path` 或 `payload`。

### <span class="concord-new-title">同一 `name` 多项</span> {#script-name-multiple}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

同一 `name` 可出现在多个 `script` 项中，分别挂在不同的 `match` 与 `type` 上。

## <span class="concord-new-field">type</span> {#script-type}

取值：`request`、`response`，必填。

```yaml
      type: response
```

同一阶段内 `match` 命中的第一条运行，其余不运行。

### <span class="concord-new-title">request</span> {#script-type-request}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
```

`request` 在请求发出前运行。

### <span class="concord-new-title">response</span> {#script-type-response}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

`response` 在响应返回后、交给客户端前运行。

## <span class="concord-new-field">match</span> {#script-match}

类型：URL 正则，必填。

```yaml
      match: ^https://api\.example\.com/
```

`match` 决定该项挂在哪些请求上：正则对完整 URL 做搜索匹配，区分大小写。

### <span class="concord-new-title">`type: response` 的匹配对象</span> {#script-match-response}

```yaml
      match: ^https://api\.example\.com/
      type: response
```

`type: response` 时匹配的仍是原请求的 URL。

## <span class="concord-new-field">require-body</span> {#script-require-body}

类型：布尔。省略时：`false`。

```yaml
      require-body: true
```

### <span class="concord-new-title">`require-body: true`</span> {#script-require-body-true}

```yaml
      require-body: true
```

`true` 时等完整正文到达再运行，正文在 `$request.body` 或 `$response.body`。

### <span class="concord-new-title">`require-body: false`</span> {#script-require-body-false}

```yaml
      require-body: false
```

`false` 时头部到达即运行，`body` 不出现。

### <span class="concord-new-title">`binary-mode`、`max-size`</span> {#script-body-reading-group}

```yaml
      require-body: true
      binary-mode: true
      max-size: 1048576
```

后两者只在读正文时起作用。

## <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

类型：布尔。省略时：`false`。

```yaml
      binary-mode: true
```

`binary-mode` 决定 `body` 的形式：`false` 时是字符串，`true` 时是 `ArrayBuffer`。

### <span class="concord-new-title">与 `require-body: true` 同用</span> {#script-binary-mode-with-body}

```yaml
      require-body: true
      binary-mode: true
```

## <span class="concord-new-field">max-size</span> {#script-max-size}

类型：整数（字节）。省略或写 `0` 时：上限为配置的 `limits.max-body-size`。

```yaml
      max-size: 1048576
```

`max-size` 是脚本可读正文的上限，在 `require-body: true` 时起作用。

### <span class="concord-new-title">正数</span> {#script-max-size-positive}

```yaml
      max-size: 1048576
```

写正数以该值为上限，不超过 `limits.body-buffer`。

### <span class="concord-new-title">`max-size: -1`</span> {#script-max-size-minus-one}

```yaml
      max-size: -1
```

写 `-1` 取满 `limits.body-buffer`。

## <span class="concord-new-field">timeout</span> {#script-timeout}

类型：数字（秒），可带小数。省略时：脚本默认超时 `5` 秒。

```yaml
      timeout: 10
```

`timeout` 是单次运行的超时秒数，HTTP 类脚本上限 `60` 秒，写得更大按 `60` 秒计。

### <span class="concord-new-title">运行前等待</span> {#script-timeout-waiting}

```yaml
      timeout: 10
```

运行前的等待时间计入超时。

### <span class="concord-new-title">定时脚本的上限</span> {#script-timeout-cron}

```yaml
cron:
  script:
    - name: daily
      timeout: 10
```

定时脚本的上限不同，见 [`cron` 的 `timeout`](cron.md#cron-timeout)。

## <span class="concord-new-field">argument</span> {#script-argument}

类型：字符串。省略时：空。

```yaml
      argument: "region=${args.region}"
```

`argument` 是传给脚本的参数，脚本以 `$argument` 读取。

### <span class="concord-new-title">`${args.region}`</span> {#script-argument-fill}

```yaml
      argument: "region=${args.region}"
```

含 `${args.<名>}` 时先按[填充规则](arguments.md#args-fill)替换，如上例最终为 `region=` 加选定的 `region` 值。
