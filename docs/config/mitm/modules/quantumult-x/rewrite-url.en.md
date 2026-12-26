---
description: "Concord MITM Quantumult X rewrite: the url and url-and-header types."
---

# URL conditions

Every Quantumult X rewrite takes a URL regex as its first condition, optionally with a request-header condition on top. `url` judges by URL alone, while `url-and-header` also requires the request-header text to match.

## `url` {#url}

`url` is the basic condition marker: only the URL regex decides whether it matches, and the rewrite type follows it.

```text
^https://ads\.example\.com/ url reject-dict
```

### Position {#url-position}

The `url` keyword sits after the URL regex and before the rewrite type name.

### When omitted {#url-omitted}

The keyword is required: a line with neither `url` nor the `url-and-header` form is not read as a Quantumult X rewrite line.

### Matching {#url-matching}

A match depends only on whether the URL regex matches anywhere in the full URL; request headers are not checked.

### What the type decides {#url-type}

The type after `url` decides which rewrite list the line enters and at which stage it runs; see the individual rewrite-type pages.

## `url-and-header` {#url-and-header}

`url-and-header` adds a request-header regex to the URL regex: the line runs only when both match.

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### Position {#url-and-header-position}

`url-and-header` is written after the URL regex and the request-header regex, before the type name, with whitespace on both sides.

### Request-header regex {#url-and-header-regex}

The request-header regex is all the text after the URL regex and before `url-and-header`, so it may contain spaces.

### When omitted {#url-and-header-omitted}

The URL regex and the request-header regex are both required: without a request-header regex the line cannot be read as `url-and-header`; an empty one also counts as missing.

### Matching {#url-and-header-matching}

The line runs only when both the URL condition and the request-header text condition match.

### Request-header text {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

The request-header text used for matching starts with the request line, followed by one `name: value` header per line; each line ends with CRLF, and a final empty line is appended.

### Request line {#url-and-header-request-line}

The request line holds only method, path, and HTTP version; the target host goes on the `Host:` line right after it.

### Types it applies to {#url-and-header-types}

Any rewrite type may carry this condition, response and script types included; the comparison is always made against the request headers.

### Judging within a stage {#url-and-header-stage}

Within one stage, every line's request-header condition is judged against the header text as it was at the start of that stage; header changes made by earlier lines do not affect later lines' condition checks.
