# <span class="concord-new-title">Remote rule sets</span> <span class="concord-new-badge">✦ New in Concord</span> {#remote-rule}

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

The URL is the rule-set address, required.

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` is the policy of the remote rule set. The value is a policy
name.

#### <span class="concord-new-title">Positional form</span>

```text
https://cdn.test/rules.txt,Proxy
```

#### <span class="concord-new-title">Default</span>

```text
https://cdn.test/rules.txt
```

Omitted, the policy is `DIRECT`.

#### <span class="concord-new-title">policy=</span>

```text
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

The positional form holds only in the first segment after the URL.
`policy=` can be written in any segment after the URL, and written after
the positional form it prevails.

#### <span class="concord-new-title">On a match</span>

```text
https://cdn.test/rules.txt,policy=Proxy
```

Rules in the set that match use this policy.

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

`tag` is the name of the remote rule set, with no name when omitted. Its order relative to `policy` and `enabled` is free.

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
```

`enabled` decides whether the line is enabled. A line with
`enabled=false` is not enabled and the rule set does not enter the
rules. Omitted, it is enabled.

#### <span class="concord-new-title">Case</span>

```text
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

The name and `false` are case-insensitive.
