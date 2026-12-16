---
description: "Concord MITM: limits."
---

# <span class="concord-new-field">limits</span> <span class="concord-new-badge">✦ New in Concord</span> {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

A mapping, empty by default; its fields are MITM resource limits. The defaults are the same on all platforms.

### <span class="concord-new-field">Positive values</span> {#limits-positive}

Positive fields override the defaults.

### <span class="concord-new-field">Zero or negative values</span> {#limits-non-positive}

Zero or negative values keep the defaults.

### <span class="concord-new-field">Fixed script limits</span> {#limits-script-fixed}

#### <span class="concord-new-field">$persistentStore</span> {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

Total limit 8 MiB. Single-value limit 4 MiB.

#### <span class="concord-new-field">console.log</span> {#limits-console-log}

```javascript
console.log(message)
```

At most 200 lines are kept for manual runs.

#### <span class="concord-new-field">$httpClient</span> {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

At most 20 redirects are followed. `timeout` defaults to 5 seconds; below 300 it is in seconds, at 300 and above in milliseconds.

### <span class="concord-new-field">script-concurrency</span> {#script-concurrency}

```yaml
script-concurrency: 4
```

Upper limit of scripts running at once, counted across HTTP, task, and hook scripts. Default `4`.

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

```yaml
max-body-size: 10485760
```

Body processing limit (bytes). Default `10 MiB`.

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

```yaml
body-buffer: 83886080
```

The combined buffering limit for request and response bodies. Default `80 MiB`.

#### <span class="concord-new-field">body-buffer unset</span> {#body-buffer-unset}

The limit is `2 × script-concurrency × max-body-size`. It is also at least `max-body-size`.

### <span class="concord-new-field">script-memory</span> {#script-memory}

```yaml
script-memory: 503316480
```

The total script memory limit. Default `480 MiB`.

#### <span class="concord-new-field">Per concurrent script</span> {#script-memory-per-script}

Each concurrent script's limit is the total divided by `script-concurrency`.

#### <span class="concord-new-field">script-memory unset</span> {#script-memory-unset}

The limit is `12 × script-concurrency × max-body-size`.

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

```yaml
capture-entries: 2000
```

Upper limit of retained HTTP capture records. Default `2000`.

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

```yaml
capture-bytes: 67108864
```

Upper limit of captured body bytes. Default `64 MiB`.

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

```yaml
certificate-cache: 1024
```

Upper limit of cached leaf certificates. Default `1024`.

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

```yaml
max-sessions: 0
```

Upper limit of concurrent decrypted TLS sessions. Default `0` (unlimited).
