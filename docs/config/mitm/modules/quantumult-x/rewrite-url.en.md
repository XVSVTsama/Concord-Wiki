---
description: "Concord MITM Quantumult X rewrite: the url and url-and-header types."
---

# <span class="concord-new-title">`url` / `url-and-header`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-title">`url`</span> {#url}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Position</span> {#url-position}

### <span class="concord-new-title">When omitted</span> {#url-omitted}

### <span class="concord-new-title">Matching</span> {#url-matching}

The line is judged by the URL regex alone.

### <span class="concord-new-title">What the type decides</span> {#url-type}

The type after `url` decides which list the line lands in and at which stage it runs; see the type sections.

## <span class="concord-new-title">`url-and-header`</span> {#url-and-header}

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### <span class="concord-new-title">Position</span> {#url-and-header-position}

### <span class="concord-new-title">Request-header regex</span> {#url-and-header-regex}

The header regex may contain spaces; it is all the text between the URL regex and `url-and-header`.

### <span class="concord-new-title">When omitted</span> {#url-and-header-omitted}

### <span class="concord-new-title">Matching</span> {#url-and-header-matching}

The line runs only when both the URL and the request-header text match.

### <span class="concord-new-title">Request-header text</span> {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

In the header text, the first line is the request line, and each following line is one `name: value`; lines end with CRLF, and a final empty line closes it.

### <span class="concord-new-title">Request line</span> {#url-and-header-request-line}

The request line holds only method, path, and version; the host stands on the `Host:` line right after it.

### <span class="concord-new-title">Types it applies to</span> {#url-and-header-types}

Every type may carry this condition, response and script types included; it is always judged against the request headers.

### <span class="concord-new-title">Judging within a stage</span> {#url-and-header-stage}

Within one stage, each line's header condition is judged against the headers as they were at the start of that stage.
