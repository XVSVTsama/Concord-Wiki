# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-url-rewrite}

The alias `rewrite` is the same as `url-rewrite`; entries
under the two keys share one list semantics:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Type: list, each entry one string. Omitted: no URL rewrite entries.

## <span class="concord-new-title">`<URL regex> [<replacement>] <type>`</span> {#url-rewrite-form}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

The parts are space-separated, with no spaces inside a part.

## <span class="concord-new-title">Regex matching</span> {#url-rewrite-matching}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

The regex search-matches the whole URL. Only the first matching entry runs.

## <span class="concord-new-title">Replacement and capture groups</span> {#url-rewrite-replacement}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

The replacement replaces only the matched part; the rest is kept. Capture groups may be referenced, as `$1` above.

## <span class="concord-new-title">Rejections and redirects</span> {#url-rewrite-direct-answer}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

Rejections and redirects answer directly. Later stages do not run.

## <span class="concord-new-title">After `transparent` / `header`</span> {#url-rewrite-after}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

After a `transparent` / `header` rewrite, `mock` matches against the new URL.

## <span class="concord-new-title">reject</span> {#reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject
    - ^https://ads\.example\.com/ - reject
```

The replacement may be omitted or written `-`. Answered with a 404 empty response, not sent upstream.

## <span class="concord-new-title">reject-200</span> {#reject-200}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-200
    - ^https://ads\.example\.com/ - reject-200
```

The replacement may be omitted or written `-`. Answered with a 200 empty response.

## <span class="concord-new-title">reject-img</span> {#reject-img}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-img
    - ^https://ads\.example\.com/ - reject-img
```

The replacement may be omitted or written `-`. Answered with a 200 1×1 GIF.

## <span class="concord-new-title">reject-dict</span> {#reject-dict}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-dict
    - ^https://ads\.example\.com/ - reject-dict
```

The replacement may be omitted or written `-`. Answered with a 200 `{}`.

## <span class="concord-new-title">reject-array</span> {#reject-array}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-array
    - ^https://ads\.example\.com/ - reject-array
```

The replacement may be omitted or written `-`. Answered with a 200 `[]`.

## <span class="concord-new-title">302</span> {#302}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

The replacement is required. Redirects with 302; `Location` is the target the replacement gives, with an empty body.

## <span class="concord-new-title">307</span> {#307}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 307
```

The replacement is required. Redirects with 307; `Location` is the target the replacement gives, with an empty body.

## <span class="concord-new-title">transparent</span> {#transparent}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

The replacement is required. The URL is rewritten with the replacement and forwarded, without notifying the client.

## <span class="concord-new-title">header</span> {#header}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

The replacement is required. The URL is rewritten with the replacement and forwarded, without notifying the client.
