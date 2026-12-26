# Rewrites {#rewrite}

Quantumult X rewrite lines consist of a URL regex, a `url` or `url-and-header` condition, and an action type. The type decides which rewrite list the line enters and at which stage it runs; see the category links at the end for specific types.

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

### Type case {#type-case}

Type names are case-insensitive; for example, `reject-dict` and `REJECT-DICT` have the same effect.

### URL regex {#url-regex}

The URL regex is taken as the first whitespace-separated segment on the line, so it cannot contain spaces; it matches this line if it matches anywhere in the full URL.

### Regex case {#regex-case}

Regexes are case-sensitive by default; inline flags such as `(?i)` make matching case-insensitive.

### Where the types land {#rewrite-targets}

Different types enter the five lists `mitm.url-rewrite`, `mitm.header-rewrite`, `mitm.body-rewrite`, `mitm.map-local`, and `mitm.script` respectively, and run in fixed stages:

In the request direction, request header rewrites are processed first, then URL rewrites and Map Local, then request body rewrites, and finally request scripts run.

In the response direction, response header rewrites are processed first, then response body rewrites, and finally response scripts run.

Lines in a module come after the profile's own lines of the same kind, but follow the same stage order.

### Only the first runs {#first-only}

`url-rewrite` and `map-local` each execute only the first matching line.

### All run {#all-run}

All matching lines in `header-rewrite` and `body-rewrite` are executed in list order; for body rewriting, later lines continue from the body rewritten by earlier lines, while the URL and header conditions of each line are judged on the content at the start of that stage, unaffected by earlier rewrites in the stage.

- [URL conditions](rewrite-url.md)

- [Reject actions](rewrite-reject.md)

- [Redirects](rewrite-redirect.md)

- [Header rewrite](rewrite-header.md)

- [Body rewrite](rewrite-body.md)

- [`echo-response`](rewrite-echo-response.md)

- [Script types](rewrite-script.md)
