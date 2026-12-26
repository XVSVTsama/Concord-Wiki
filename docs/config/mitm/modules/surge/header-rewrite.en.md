# Header Rewrite {#header-rewrite}

`[Header Rewrite]` can add, delete and replace HTTP headers before a request is sent upstream or before a response is returned to the client.

```text
[Header Rewrite]
http-request ^http://example.com header-add DNT 1
http-request ^http://example.com header-del Cookie
http-request ^http://example.com header-replace User-Agent Unknown
http-response ^http://example.com header-replace-regex Date 2022 2023
```

An ordinary line gives, in order, the direction, URL regex, action, field name and arguments; `header-text-replace` is the exception: it has no field name, and the regex and replacement string for the whole header text follow the action directly. The direction may be omitted, in which case it is treated as `http-request`. HTTPS requests require enabling MITM for the corresponding host first.

## Actions {#actions}

| Action | Effect |
| --- | --- |
| `header-add` | Appends a header; it is added even when a header of the same name already exists |
| `header-del` | Deletes the specified field from the headers |
| `header-replace` | Replaces the field's existing value with a new value; makes no change when the field does not exist |
| `header-replace-regex` | Rewrites the field value using a regex and replacement template; makes no change when the field does not exist |
| `header-text-replace` | Performs a regex replacement on the entire request or response header text (including the first request line or status line), so it may change the method, path or status code, but Host does not change with it |

```text
[Header Rewrite]
^http://example.com header-del DNT
^http://example.com header-add DNT 1
```

Replacing a field when it exists and filling it in when absent is expressed by `header-del` and `header-add` on two consecutive lines, as in the example above. Lines involving `Content-Length` or `Transfer-Encoding` are rejected at the parsing stage.
