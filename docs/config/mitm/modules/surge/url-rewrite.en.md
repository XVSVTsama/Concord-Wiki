# URL Rewrite {#url-rewrite}

Rules in `[URL Rewrite]` match the full request URL with a regular expression; after a match, they can rewrite the URL in place, return a redirect response to the client, or directly reject the request.

```text
[URL Rewrite]
^http://www\.google\.cn http://www.google.com header
^http://yachen\.com https://yach.me 302
^http://ad\.com/ad\.png _ reject
```

A line consists of three parts in order: the matching regex, the replacement value and the action type; when the action type is not written, it is treated as `header`. Capture references such as `$1` can be used in the replacement value. These rules apply only to requests passing through the HTTP engine; HTTPS requests require enabling MITM for the corresponding host first.

## `header` {#header}

After a match, it directly changes the address of the request about to be sent; if the new address changes the host, the request is also sent to the new host, and the client receives no redirect response. When multiple rules match at the same time, only the first takes effect. The URL produced by replacement must be a valid `http` or `https` address; otherwise the rewrite is not completed.

```text
^http://www\.google\.cn http://www.google.com header
```

## `302` and `307` {#redirect}

Such rules give the client a redirect response, with the replacement value written to the `Location` header. `307` keeps the original request method and body; `302` gives no guarantee of preserving the method and body.

```text
^http://api\.example\.com/v1 https://api.example.com/v2 307
```

## `reject` {#reject}

Directly rejects the request after the URL matches. The replacement value is not used at this point; write `_` as a placeholder.