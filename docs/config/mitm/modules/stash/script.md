# <span class="concord-new-title">script</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-script}

每项是一个映射，`name` 对应 [`script-providers`](script-providers.md#script-providers) 中同名项的脚本本体：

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

```yaml
      name: clean
```

类型：字符串，必填；脚本名，也是 `script-providers` 的键，本体取同名项的 `url`、`path` 或 `payload`，同一 `name` 可出现在多个项中、分别挂在不同的 `match` 与 `type` 上。

## <span class="concord-new-field">type</span> {#script-type}

```yaml
      type: response
```

取值：`request`、`response`，必填；`request` 在请求发出前运行，`response` 在响应返回后、交给客户端前运行，同一阶段内 `match` 命中的第一条运行、其余不运行。

## <span class="concord-new-field">match</span> {#script-match}

```yaml
      match: ^https://api\.example\.com/
```

类型：URL 正则，必填；对完整 URL 做搜索匹配、区分大小写，`type: response` 时匹配的仍是原请求的 URL。

## <span class="concord-new-field">require-body</span> {#script-require-body}

```yaml
      require-body: true
```

类型：布尔，省略时 `false`；`true` 时等完整正文到达再运行，正文在 `$request.body` 或 `$response.body`，`false` 时头部到达即运行、`body` 不出现，`binary-mode` 与 `max-size` 只在读正文时起作用。

## <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

```yaml
      binary-mode: true
```

类型：布尔，省略时 `false`；决定 `body` 的形式，`false` 时是字符串、`true` 时是 `ArrayBuffer`。

## <span class="concord-new-field">max-size</span> {#script-max-size}

```yaml
      max-size: 1048576
```

类型：整数（字节）；脚本可读正文的上限，在 `require-body: true` 时起作用，省略或写 `0` 时上限为配置的 `limits.max-body-size`，写正数以该值为上限且不超过 `limits.body-buffer`，写 `-1` 取满 `limits.body-buffer`。

## <span class="concord-new-field">timeout</span> {#script-timeout}

```yaml
      timeout: 10
```

类型：数字（秒），可带小数，省略时脚本默认超时 `5` 秒；单次运行的超时秒数，运行前的等待计入超时，HTTP 类脚本上限 `60` 秒、写得更大按 `60` 计，定时脚本的上限见 [`cron` 的 `timeout`](cron.md#cron-timeout)。

## <span class="concord-new-field">argument</span> {#script-argument}

```yaml
      argument: "region=${args.region}"
```

类型：字符串，省略时为空；传给脚本的参数，脚本以 `$argument` 读取，含 `${args.<名>}` 时先按[填充规则](arguments.md#args-fill)替换，如上例最终为 `region=` 加选定的 `region` 值。
