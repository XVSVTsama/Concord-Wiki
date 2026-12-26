# Body Rewrite {#body-rewrite}

`[Body Rewrite]` offers two kinds of rewriting: replacing textual bodies with regular expressions, or processing JSON-structured request and response bodies through jq expressions.

```text
[Body Rewrite]
http-request ^https?://example\.com/ value abc
http-response ^https?://example\.com/ documents Surge
http-response-jq ^https?://example\.com/ .headers |= with_entries(select(.key | test("^X-") | not))
```

## Regex rewrite {#regex}

A regex rewrite line starts with `http-request` or `http-response`, followed by a URL regex, the first body regex and its replacement text; the same line may also continue with several regex–replacement pairs. Replacement text can use capture references such as `$1`, and `^` and `$` in a body regex use each line as a match boundary.

The content to be rewritten must be valid UTF-8 text. Multiple matching rules are applied in registration order one after another; when the original text has no body, `^$` can be used to create one. Body rewrites provided by modules also undergo runtime condition checks: a body transferred as a stream, gRPC, resource pressure, unmet encoding conditions or failure to obtain a resource lease all cause the rewrite to be skipped; only after all conditions are met does it actually execute line by line.

## jq rewrite {#jq}

The third argument of `http-request-jq` and `http-response-jq` is a jq expression. The input body must be JSON, and there are three fallbacks: when the expression produces no output, the original body is kept with no notice; when the body is not valid JSON, the original body is kept and only a single debug log is written; when the expression is invalid or fails to execute, the original body is likewise kept and a warning is recorded.

Body rewriting must first buffer the complete body, so it takes effect only for requests handled by the HTTP engine; HTTPS requests still need the corresponding host allowed in MITM in advance. Lines in modules merge into the configuration's `mitm.body-rewrite`, placed after the configuration's own lines, with modules ordered by load order and lines within a module in written order; when a module completely lacks this section, the configuration remains unchanged. All matching lines run in sequence, and each later line reads the result modified by the previous line. In the flow, body rewriting happens before HTTP scripts, so scripts receive the already rewritten body.