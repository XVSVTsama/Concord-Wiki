# HTTP and Logic Rules

### <span class="concord-new-field">URL-REGEX</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#url-regex}

Runs a regex match against the full URL of an HTTP request; a match anywhere counts.

When the condition contains a comma, wrap the whole condition in double quotes, as in `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`.

Judged from the request read by the MITM engine. While the request has not been read yet, the state is undetermined: it does not match, and matching continues downward; wrapped in `NOT`, it does not become a match either.

### <span class="concord-new-field">USER-AGENT</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#user-agent}

Runs a wildcard match against the `User-Agent` header of an HTTP request; only `*` and `?` are supported, and matching is case-sensitive.

When the condition contains a comma, wrap the whole condition in double quotes.

While the request has not been read by the MITM engine yet, the state is undetermined, as with `URL-REGEX`. For connections established through an HTTP proxy `CONNECT`, before the request is read, the `User-Agent` of the `CONNECT` request is used.

### <span class="concord-new-field">SCRIPT</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#script}

`SCRIPT,script-name,target`: the `rule` script of the same name decides whether it matches.

Scripts are declared in `mitm.script`, or by a module's `[Script]` as `<name> = type=rule,script-path=…`. The script reads `$request` and answers with `$done({matched})`.

Within one connection, the same script runs at most once; when the MITM engine routes requests one by one, it runs at most once per request. Inside a logic rule, write `SCRIPT,script-name` without a target.

Scripts run only while `mitm` is enabled. With no corresponding declaration, the rule never matches. It likewise does not match if the script is missing, throws, times out, or does not answer a boolean.

The additional parameter `requires-resolve` means the hostname is resolved first and all addresses are passed to the script as `dnsResult`, as in `SCRIPT,ad-check,REJECT,requires-resolve`.

### AND & OR & NOT

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

*payload1* and *payload2* are a rule type and other payload, such as `DOMAIN,google.com`. Logic rules can nest; `NOT` can contain only one.

### SUB-RULE

Matches into a [sub-rule](../sub-rule.md); inside the parentheses is one condition.

### MATCH

Matches all requests; no condition needed.
