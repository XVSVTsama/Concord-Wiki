# <span class="concord-new-title">script</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-script}

Each entry is a mapping, and `name` corresponds to the script
in the same-named [`script-providers`](script-providers.md#script-providers) entry:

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

Type: string, required.

```yaml
      name: clean
```

`name` is the script name and also its `script-providers` key: the code that runs is the same-named entry's `url`, `path` or `payload`.

### <span class="concord-new-title">One `name`, several entries</span> {#script-name-multiple}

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

One `name` may appear in several `script` entries, hung on different `match` and `type` values.

## <span class="concord-new-field">type</span> {#script-type}

Values: `request`, `response`; required.

```yaml
      type: response
```

Within one stage, the first entry whose `match` hits runs; the rest do not.

### <span class="concord-new-title">request</span> {#script-type-request}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
```

`request` runs before the request is sent.

### <span class="concord-new-title">response</span> {#script-type-response}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

`response` runs after the response returns, before it is handed to the client.

## <span class="concord-new-field">match</span> {#script-match}

Type: URL regex, required.

```yaml
      match: ^https://api\.example\.com/
```

`match` decides which requests the entry hangs on: the regex search-matches the whole URL, case-sensitively.

### <span class="concord-new-title">What `type: response` matches</span> {#script-match-response}

```yaml
      match: ^https://api\.example\.com/
      type: response
```

With `type: response` it still matches the original request's URL.

## <span class="concord-new-field">require-body</span> {#script-require-body}

Type: boolean. Omitted: `false`.

```yaml
      require-body: true
```

### <span class="concord-new-title">`require-body: true`</span> {#script-require-body-true}

```yaml
      require-body: true
```

With `true` the script runs once the complete body has arrived, the body in `$request.body` or `$response.body`.

### <span class="concord-new-title">`require-body: false`</span> {#script-require-body-false}

```yaml
      require-body: false
```

With `false` it runs when the headers arrive and `body` does not appear.

### <span class="concord-new-title">`binary-mode`, `max-size`</span> {#script-body-reading-group}

```yaml
      require-body: true
      binary-mode: true
      max-size: 1048576
```

Those two act only when a body is read.

## <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

Type: boolean. Omitted: `false`.

```yaml
      binary-mode: true
```

`binary-mode` decides the form of `body`: a string with `false`, an `ArrayBuffer` with `true`.

### <span class="concord-new-title">Used with `require-body: true`</span> {#script-binary-mode-with-body}

```yaml
      require-body: true
      binary-mode: true
```

## <span class="concord-new-field">max-size</span> {#script-max-size}

Type: integer (bytes). Omitted or `0`: the limit is the profile's `limits.max-body-size`.

```yaml
      max-size: 1048576
```

`max-size` is the limit on the body the script can read, acting with `require-body: true`.

### <span class="concord-new-title">Positive value</span> {#script-max-size-positive}

```yaml
      max-size: 1048576
```

A positive value is the limit, not above `limits.body-buffer`.

### <span class="concord-new-title">`max-size: -1`</span> {#script-max-size-minus-one}

```yaml
      max-size: -1
```

`-1` takes the full `limits.body-buffer`.

## <span class="concord-new-field">timeout</span> {#script-timeout}

Type: number (seconds), fractions allowed. Omitted: the script default timeout, `5` seconds.

```yaml
      timeout: 10
```

`timeout` is the per-run timeout in seconds, capped at `60` seconds for HTTP scripts; a larger value counts as `60`.

### <span class="concord-new-title">Waiting before the run</span> {#script-timeout-waiting}

```yaml
      timeout: 10
```

Waiting time before the run counts into it.

### <span class="concord-new-title">Cap for scheduled scripts</span> {#script-timeout-cron}

```yaml
cron:
  script:
    - name: daily
      timeout: 10
```

Scheduled scripts have a different cap, see [`cron`'s `timeout`](cron.md#cron-timeout).

## <span class="concord-new-field">argument</span> {#script-argument}

Type: string. Omitted: empty.

```yaml
      argument: "region=${args.region}"
```

`argument` is the argument handed to the script, read as `$argument`.

### <span class="concord-new-title">`${args.region}`</span> {#script-argument-fill}

```yaml
      argument: "region=${args.region}"
```

An `${args.<name>}` inside it is filled first, per the [filling rules](arguments.md#args-fill), so the example ends as `region=` plus the chosen `region` value.
