# <span class="concord-new-title">Remote rule sets</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#remote-rule}

Loon plugin rules are limited to `DIRECT`, the `REJECT` family, and `PROXY`; when omitted, the policy defaults to `DIRECT`, and `PROXY` means the policy group selected by the user. The URL rule-set parameters below are the input format accepted by the Concord module.

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

The URL is the rule set address and is required.

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

`policy` is the policy of the remote rule set, its value is a policy name, and a match inside the set uses that policy; the positional form holds only in the first segment after the URL, `policy=` can be written in any segment after the URL and written after the positional form its value prevails, and omitted the policy is `DIRECT`.

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

`tag` is the name of the remote rule set, omitted there is no name, and its order relative to `policy` and `enabled` is unrestricted.

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

`enabled` decides whether the line is enabled; an `enabled=false` line is not enabled and the rule set does not enter the rules, and omitted the line is enabled. The name and `false` are case-insensitive.
