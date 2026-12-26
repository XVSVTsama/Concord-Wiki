---
description: "Concord MITM：limits 上限。"
---

# limits {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

该字段是映射，默认不写；用于调整 MITM 的资源用量上限。所有平台使用同一组默认值。

### 正数 {#limits-positive}

填写正数时，以该数值覆盖对应的默认上限。

### 零或负数 {#limits-non-positive}

填写 `0` 或负数不会生效，仍采用默认上限。

### 脚本固定上限 {#limits-script-fixed}

#### $persistentStore {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

所有键值合计最多占用 8 MiB，单个值最大 4 MiB。

#### console.log {#limits-console-log}

```javascript
console.log(message)
```

手动执行脚本时，最多留存 200 行控制台输出。

#### $httpClient {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

单次请求最多跟随 20 次重定向。`timeout` 默认 5 秒；数值小于 300 时单位是秒，大于等于 300 时单位是毫秒。

### script-concurrency {#script-concurrency}

```yaml
script-concurrency: 4
```

引擎范围内允许同时运行的脚本数，默认 `4`。HTTP 脚本、任务类脚本以及规则和 DNS 等钩子脚本共同占用这些名额。

### max-body-size {#max-body-size}

```yaml
max-body-size: 10485760
```

默认情况下单个正文的读取上限（字节），默认 `10 MiB`；脚本未单独设置 `max-size` 时也使用这个值。

### body-buffer {#body-buffer}

```yaml
body-buffer: 83886080
```

请求正文与响应正文共享的缓冲额度。默认 `80 MiB`；若填写的正数小于 `max-body-size`，实际按 `max-body-size` 计算。脚本通过 `$done` 返回并随消息发送的正文（包括直接构造的应答）在发出前同样占用这份额度；额度不足时该次脚本运行被判为失败，消息沿用原内容发送，原本准备由请求脚本直接应答的请求则继续发往上游。

#### 未写 body-buffer {#body-buffer-unset}

未显式配置时，额度取 `2 × script-concurrency × max-body-size`，且结果不会低于 `max-body-size`。

### script-memory {#script-memory}

```yaml
script-memory: 503316480
```

全部并发脚本共享的 QuickJS 堆内存上限，默认 `480 MiB`。配置值若小于 `script-concurrency`，配置会被拒绝。

#### 每个并发脚本 {#script-memory-per-script}

每个并发槽位可分得的上限等于总量除以 `script-concurrency`。

#### 未写 script-memory {#script-memory-unset}

未显式配置时，总量取 `12 × script-concurrency × max-body-size`。

### capture-entries {#capture-entries}

```yaml
capture-entries: 2000
```

保留的 HTTP 捕获条目数量上限，默认 `2000`。

### capture-bytes {#capture-bytes}

```yaml
capture-bytes: 67108864
```

捕获内容中正文字节的总额上限，默认 `64 MiB`。

### certificate-cache {#certificate-cache}

```yaml
certificate-cache: 1024
```

缓存已签发叶子证书的数量上限，默认 `1024`。

### max-sessions {#max-sessions}

```yaml
max-sessions: 0
```

同时保持解密状态的 TLS 会话上限，默认 `0`，表示不限制。
