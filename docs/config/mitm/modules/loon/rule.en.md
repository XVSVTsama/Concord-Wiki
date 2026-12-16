# <span class="concord-new-title">Rules and remote rule sets</span> <span class="concord-new-badge">✦ New in Concord</span> {#rule-remote-rule}

The basic form of `[Rule]` is as in Surge, and its lines sit before
the configuration's own rules. The two additional Loon forms are:

```text
DOMAIN-SUFFIX,example.com
DOMAIN-SUFFIX,example.com,no-resolve
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

On a line whose third segment is an option or empty, the policy is
`DIRECT`. Options follow the payload, in the Surge forms such as
`no-resolve`.

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

A whole line written as `<rule-set URL>,<policy>[,options…]` references
a remote rule set; the policy defaults to `DIRECT` and options follow
the policy.

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

With the policy omitted, the policy is `DIRECT`.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
```

`update-interval` is an option of a URL rule-set line in `[Rule]`. The
value is the update interval in seconds, written after the policy.

#### <span class="concord-new-title">Negative and omitted</span>

```text
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy
```

A negative value means no updates. Omitted, the update interval is the
host default.

#### <span class="concord-new-title">no-resolve</span>

```text
https://cdn.test/rules.txt,Proxy,no-resolve
```

A `no-resolve` on the same line means a match does not trigger DNS
resolution.

`[Remote Rule]` holds one remote rule set per line:

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

The URL is the rule-set address, required, at the start of the line;
the policy and options follow it.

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

The policy can also be the positional segment after the URL, as in
`https://cdn.test/rules.txt,Proxy`.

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

`tag` is the name of the remote rule set; the value is text, written
in a comma segment after the URL, with no name when omitted. `tag`
decides only the name and does not change the rule-set address or
policy; its order relative to `policy` and `enabled` is free.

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
