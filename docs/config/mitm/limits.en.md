---
description: "Concord MITM: limits."
---

# limits {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

This field is a mapping, omitted by default; it adjusts the resource usage limits for MITM. All platforms use the same set of defaults.

### Positive values {#limits-positive}

When a positive number is given, it overrides the corresponding default limit.

### Zero or negative values {#limits-non-positive}

A value of `0` or a negative number has no effect; the default limit is still used.

### Fixed script limits {#limits-script-fixed}

#### $persistentStore {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

All keys and values together occupy at most 8 MiB, and a single value is at most 4 MiB.

#### console.log {#limits-console-log}

```javascript
console.log(message)
```

When a script is run manually, at most 200 lines of console output are kept.

#### $httpClient {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

A single request follows at most 20 redirects. `timeout` defaults to 5 seconds; values below 300 are in seconds, and values of 300 or more are in milliseconds.

### script-concurrency {#script-concurrency}

```yaml
script-concurrency: 4
```

The number of scripts allowed to run concurrently within the engine, default `4`. HTTP scripts, task-type scripts, and hook scripts such as rule and DNS scripts all share these slots.

### max-body-size {#max-body-size}

```yaml
max-body-size: 10485760
```

By default, the read limit for a single body (in bytes) is `10 MiB`; scripts that do not set their own `max-size` also use this value.

### body-buffer {#body-buffer}

```yaml
body-buffer: 83886080
```

The buffer quota shared by request bodies and response bodies. Default `80 MiB`; if a positive value is smaller than `max-body-size`, it is effectively treated as `max-body-size`. A body returned by a script via `$done` and sent with the message (including a directly constructed response) also occupies this quota before it is sent. If there is not enough quota, that script run is considered failed, the message is sent with its original content, and a request that was originally to be answered directly by the request script instead continues to the upstream server.

#### body-buffer not set {#body-buffer-unset}

When not explicitly configured, the quota is `2 × script-concurrency × max-body-size`, and the result is never lower than `max-body-size`.

### script-memory {#script-memory}

```yaml
script-memory: 503316480
```

The QuickJS heap memory limit shared by all concurrent scripts, default `480 MiB`. If the configured value is less than `script-concurrency`, the configuration is rejected.

#### Per concurrent script {#script-memory-per-script}

The limit available to each concurrency slot equals the total divided by `script-concurrency`.

#### script-memory not set {#script-memory-unset}

When not explicitly configured, the total is `12 × script-concurrency × max-body-size`.

### capture-entries {#capture-entries}

```yaml
capture-entries: 2000
```

Upper limit on the number of retained HTTP capture entries, default `2000`.

### capture-bytes {#capture-bytes}

```yaml
capture-bytes: 67108864
```

Upper limit on the total body bytes in captured content, default `64 MiB`.

### certificate-cache {#certificate-cache}

```yaml
certificate-cache: 1024
```

Upper limit on the number of cached issued leaf certificates, default `1024`.

### max-sessions {#max-sessions}

```yaml
max-sessions: 0
```

Upper limit on TLS sessions kept decrypted at the same time, default `0`, meaning unlimited.
