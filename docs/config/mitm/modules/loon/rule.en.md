# Rules {#rule-remote-rule}

`[Rule]` lines follow Surge's rule types and matching methods, using the match result to determine the policy used by a connection or request. The policy segment may be omitted (then it is `DIRECT`), or may be `DIRECT`, the built-in `REJECT` family, or a named policy mapped through `module-policy`; an unmapped named policy is treated as the outbound of the same name. Plugin rules as a whole are placed before the configuration's own rules, and rules in the same batch keep the order in the file; when the target is a domain, domain rules are tried first, and DNS resolution is triggered only when none match and the next rule is an IP-type rule.

### DOMAIN-SUFFIX,example.com,no-resolve {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

A line has the structure `type,payload[,policy][,options…]`. If the third segment is one of `no-resolve`, `extended-matching`, `pre-matching`, or `requires-resolve`, it is treated as an option rather than a policy name, and the policy is treated as `DIRECT`; only any other name is treated as a policy, with options following the policy. Omitting the third segment entirely likewise uses `DIRECT`.

### https://cdn.test/rules.txt,Proxy {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

When the first segment is an http(s) URL directly, the line references a remote rule set, and the URL is required; the second segment may carry a policy name (omitted means `DIRECT`), followed by options. Writing `tag=…` on the same line is not used; the rule set uses an internally computed name based on the URL.

### DIRECT {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

When no policy is written, connections to matching targets use the built-in `DIRECT`; this default applies to both ordinary rules and rule-set lines written directly with a URL.

### update-interval {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy,no-resolve
```

`update-interval` specifies the update interval of a URL rule set in seconds. A negative number is treated as no automatic update (recorded as 0), and when omitted the host decides the default. When `no-resolve` is written on the same line, the option is recorded on the rule, indicating that a match does not trigger DNS resolution.
