# script {#http-script}

`http.script` runs JavaScript in the request phase or response phase. Each item is a mapping that associates, through `name`, the same-named script in `script-providers`:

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

Type: string, required. It is the script name and the key in `script-providers`; the script body comes from the same-named provider's `url`, `path`, or `payload`. The same `name` may appear in several items, bound to different `match` and `type` values. When an undeclared script name is referenced, that script item is ignored.

## type {#script-type}

```yaml
      type: response
```

Values: `request` or `response`, required. `request` runs before the request is sent, and `response` runs after the response is received and before it is handed to the client; within one phase, only the first matching script in rule order runs.

## match {#script-match}

```yaml
      match: ^https://api\.example\.com/
```

Type: URL regex, required. The regex search-matches the full URL case-sensitively; for `type: response`, it matches the final upstream URL after request-phase processing has completed.

## require-body {#script-require-body}

```yaml
      require-body: true
```

Type: boolean; when omitted it is `false`. When `true`, the script waits for the complete body to arrive before running, and the body is provided through `$request.body` or `$response.body`; when `false`, the body is not read and there is no `body` in the script. `binary-mode` and `max-size` take effect only when the body needs to be read. When the body exceeds the limit, its encoding cannot be handled, or in text mode the content cannot be read as text (such as gRPC or non-UTF-8), the script is skipped and the message continues as is; when the lower-level flow that reads the body fails, the failing stream is retained, and subsequent passthrough cannot be guaranteed.

## binary-mode {#script-binary-mode}

```yaml
      binary-mode: true
```

Type: boolean; when omitted it is `false`. It determines the form of the body in the script: a string when `false`, a `Uint8Array` when `true`.

## max-size {#script-max-size}

```yaml
      max-size: 1048576
```

Type: integer, in bytes. It caps the body size the script can read and takes effect only with `require-body: true`: when omitted or set to `0`, the configuration item `limits.max-body-size` is used; a positive value sets the cap, never above `limits.body-buffer`; `-1` uses the full `limits.body-buffer`.

## timeout {#script-timeout}

```yaml
      timeout: 10
```

Type: number, in seconds, decimals allowed. When omitted, the default of 5 seconds is used; it limits the duration of one script run, including the time spent waiting for an available script execution slot. HTTP scripts have a cap of 60 seconds, and larger values are treated as 60; for the scheduled script cap, see [`cron`'s `timeout`](cron.md#cron-timeout).

## argument {#script-argument}

```yaml
      argument: "region=${args.region}"
```

Type: string; when omitted, `$argument` is not defined in the script. This is the argument passed to the script, read by the script through `$argument`; if it contains `${args.<name>}`, it is first expanded according to the [fill rules](arguments.md#args-fill). For example, after the user selects a region, the sample yields `region=` followed by the corresponding region value.

## $done {#script-done}

The `$done` return forms of request scripts and response scripts differ by phase: a request script may modify the URL, request headers, and request body, or directly provide a response or abort the flow; a response script may modify the status code, response headers, response body, and trailers, or abort. For the full description, see [`$done` return results](../../runtime-done.md#done-http-request). When a response script's `require-body` is `false`, if `$done` returns a `body`, the exchange is aborted.
