# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-url-rewrite}

The alias `rewrite` is the same as `url-rewrite`, entries under both keys sharing one list semantics; the type is a list of one string per item, and omitted there are no URL-rewrite entries:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## <span class="concord-new-title">`^http://example\.com/ https://example.com/ 302`</span> {#url-rewrite-form}

The three parts are space-separated and contain no spaces themselves; the regex search-matches the full URL, only the first matching item runs, and the replacement replaces only the matched span (the unmatched head and tail stay) and may reference capture groups.

Refusals and redirects answer directly and later stages do not run; after a `transparent` / `header` rewrite, `mock` matches against the new URL.

## <span class="concord-new-title">reject</span> {#reject}

The replacement may be omitted or written `-`; answered with an empty 404 response, not sent upstream.

## <span class="concord-new-title">reject-200</span> {#reject-200}

The replacement may be omitted or written `-`; answered with an empty 200 response.

## <span class="concord-new-title">reject-img</span> {#reject-img}

The replacement may be omitted or written `-`; answered with a 1×1 GIF at 200.

## <span class="concord-new-title">reject-dict</span> {#reject-dict}

The replacement may be omitted or written `-`; answered with `{}` at 200.

## <span class="concord-new-title">reject-array</span> {#reject-array}

The replacement may be omitted or written `-`; answered with `[]` at 200.

## <span class="concord-new-title">302</span> {#302}

The replacement is required; a 302 redirect with `Location` set to the replacement target and an empty body.

## <span class="concord-new-title">307</span> {#307}

The replacement is required; a 307 redirect with `Location` set to the replacement target and an empty body.

## <span class="concord-new-title">transparent</span> {#transparent}

The replacement is required; the URL is rewritten with the replacement and forwarded without notifying the client.

## <span class="concord-new-title">header</span> {#header}

The replacement is required; the URL is rewritten with the replacement and forwarded without notifying the client.
