---
description: "Concord MITM 脚本参数：script-path、timeout、argument 与 argument-json。"
---

# <span class="concord-new-title">script-path / timeout / argument / argument-json</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">script-path</span> {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

该行运行时运行的脚本文件路径，必填，相对资源目录（主目录下 `mitm/resources/`）。模块行中此处可写远程 URL，见[模块](modules/index.md)。

## <span class="concord-new-field">timeout</span> {#timeout}

单次运行的超时秒数，可带小数，取值为正数，默认 `5` 秒。所有类型脚本的运行都受此值限制。HTTP 类、`rule`、`dns` 最长 `60` 秒，`cron`、`event`、`generic` 最长 `3600` 秒，写得更大按上限计；运行前的等待计入超时。

#### <span class="concord-new-field">http-request</span> {#timeout-http-request}

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">http-response</span> {#timeout-http-response}

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">rule</span> {#timeout-rule}

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### <span class="concord-new-field">dns</span> {#timeout-dns}

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### <span class="concord-new-field">cron</span> {#timeout-cron}

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### <span class="concord-new-field">event</span> {#timeout-event}

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### <span class="concord-new-field">generic</span> {#timeout-generic}

```text
a = type=generic,timeout=3600,script-path=a.js
```

## <span class="concord-new-field">argument</span> {#argument}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

传给脚本的字符串参数，脚本以 `$argument` 读取。

## <span class="concord-new-field">argument-json</span> {#argument-json}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

传给脚本的 JSON 参数，脚本以 `$argument` 读取。

### <span class="concord-new-field">类型</span> {#argument-json-types}

`$argument` 的类型与 JSON 一致：对象、数组、数字、布尔、字符串

### <span class="concord-new-field">与 argument 都写</span> {#argument-json-with-argument}

与 `argument` 都写时，`$argument` 取 `argument-json` 的值。

### <span class="concord-new-field">argument-json=null</span> {#argument-json-null}

写 `argument-json=null` 时，`$argument` 不出现。
