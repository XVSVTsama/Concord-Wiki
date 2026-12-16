# <span class="concord-new-title">script</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-script}

Each item is a mapping whose `name` corresponds to the script code of the same-named [`script-providers`](script-providers.md#script-providers) item:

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

Type: string, required; the script name and `script-providers` key, the code coming from the same-named item's `url`, `path` or `payload`, and one `name` may appear in several items under different `match` and `type` values.

## <span class="concord-new-field">type</span> {#script-type}

```yaml
      type: response
```

Values: `request`, `response`, required; `request` runs before the request is sent, `response` after the response returns and before it reaches the client, and within one stage the first `match` hit runs and the rest do not.

## <span class="concord-new-field">match</span> {#script-match}

```yaml
      match: ^https://api\.example\.com/
```

Type: URL regex, required; it search-matches the full URL case-sensitively, and under `type: response` still matches the original request URL.

## <span class="concord-new-field">require-body</span> {#script-require-body}

```yaml
      require-body: true
```

Type: boolean, omitted meaning `false`; `true` waits for the full body before running, the body in `$request.body` or `$response.body`, `false` runs once headers arrive with no `body`, and `binary-mode` and `max-size` act only when the body is read.

## <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

```yaml
      binary-mode: true
```

Type: boolean, omitted meaning `false`; it decides the form of `body`, a string when `false` and an `ArrayBuffer` when `true`.

## <span class="concord-new-field">max-size</span> {#script-max-size}

```yaml
      max-size: 1048576
```

Type: integer (bytes); the cap on body the script can read, acting under `require-body: true`, omitted or `0` meaning the profile's `limits.max-body-size`, a positive value capping at that value and no more than `limits.body-buffer`, and `-1` taking the full `limits.body-buffer`.

## <span class="concord-new-field">timeout</span> {#script-timeout}

```yaml
      timeout: 10
```

Type: number (seconds), decimals allowed, omitted meaning the script default timeout of `5` seconds; the per-run timeout including waiting before the run, capped at `60` seconds for HTTP scripts with larger values counting as `60`, the scheduled-script cap being [`cron` `timeout`](cron.md#cron-timeout).

## <span class="concord-new-field">argument</span> {#script-argument}

```yaml
      argument: "region=${args.region}"
```

Type: string, omitted meaning empty; the argument passed to the script, read as `$argument`, with `${args.<name>}` first substituted per the [fill rules](arguments.md#args-fill), the example ending as `region=` plus the chosen `region` value.
