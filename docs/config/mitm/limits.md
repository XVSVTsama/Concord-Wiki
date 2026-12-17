---
description: "Concord MITM：limits 上限。"
---

# <span class="concord-new-field">limits</span> <span class="concord-new-badge">✦ Concord 新增</span> {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

映射，默认为空，字段为 MITM 的资源上限。各平台缺省相同。

### <span class="concord-new-field">正数</span> {#limits-positive}

为正数的字段覆盖缺省值。

### <span class="concord-new-field">零或负数</span> {#limits-non-positive}

写零或负数则保持缺省。

### <span class="concord-new-field">脚本固定上限</span> {#limits-script-fixed}

#### <span class="concord-new-field">$persistentStore</span> {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

总量上限 8 MiB。单值上限 4 MiB。

#### <span class="concord-new-field">console.log</span> {#limits-console-log}

```javascript
console.log(message)
```

为手动运行保留至多 200 行。

#### <span class="concord-new-field">$httpClient</span> {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

至多跟随 20 次重定向。`timeout` 缺省 5 秒，小于 300 按秒计、300 及以上按毫秒计。

### <span class="concord-new-field">script-concurrency</span> {#script-concurrency}

```yaml
script-concurrency: 4
```

同时运行的脚本数上限，HTTP、任务与钩子脚本合计计数。默认 `4`。

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

```yaml
max-body-size: 10485760
```

正文处理上限（字节）。默认 `10 MiB`。

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

```yaml
body-buffer: 83886080
```

请求与响应正文合计的缓冲上限。正数值低于 `max-body-size` 时按 `max-body-size` 取值。默认 `80 MiB`。

#### <span class="concord-new-field">未写 body-buffer</span> {#body-buffer-unset}

上限为 `2 × script-concurrency × max-body-size`。且不小于 `max-body-size`。

### <span class="concord-new-field">script-memory</span> {#script-memory}

```yaml
script-memory: 503316480
```

脚本内存总量上限。默认 `480 MiB`。配置值必须不小于 `script-concurrency`，否则配置被拒。

#### <span class="concord-new-field">每个并发脚本</span> {#script-memory-per-script}

每个并发脚本的上限为总量除以 `script-concurrency`。

#### <span class="concord-new-field">未写 script-memory</span> {#script-memory-unset}

上限为 `12 × script-concurrency × max-body-size`。

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

```yaml
capture-entries: 2000
```

保留的 HTTP 捕获记录数上限。默认 `2000`。

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

```yaml
capture-bytes: 67108864
```

捕获正文字节上限。默认 `64 MiB`。

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

```yaml
certificate-cache: 1024
```

缓存的叶子证书数量上限。默认 `1024`。

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

```yaml
max-sessions: 0
```

并发解密 TLS 会话上限。默认 `0`（不限）。
