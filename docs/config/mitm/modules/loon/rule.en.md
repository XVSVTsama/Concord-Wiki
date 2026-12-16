# Rules and remote rule sets (<span class="concord-new-title">[Rule]</span> / <span class="concord-new-title">[Remote Rule]</span>) <span class="concord-new-badge">✦ New in Concord</span> {#rule-remote-rule}

The basic form of `[Rule]` is as in Surge, and its lines sit before
the configuration's own rules. The two additional Loon forms are:

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- On a line whose third segment is an option or empty, the policy is
  `DIRECT`. Options follow the payload, in the Surge forms such as
  `no-resolve`.
- A whole line written as `<rule-set URL>,<policy>[,options…]`
  references a remote rule set; the policy defaults to `DIRECT` and
  options follow the policy.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
```

`update-interval` is an option of a URL rule-set line in `[Rule]`;
the value is the update interval in seconds, written after the
policy. A negative value means no updates; omitted, the update
interval is the host default. A `no-resolve` on the same line means
a match does not trigger DNS resolution.

`[Remote Rule]` holds one remote rule set per line:

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

| Part | Values | Default |
|---|---|---|
| URL | Rule-set address, required, at the start of the line | — |
| Policy | A policy name, positional or `policy=<policy>` | `DIRECT` |
| `tag` | Text, a name | None |
| `enabled` | `false` | Enabled |

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` is the policy of the remote rule set; the value is a policy
name. The policy can also be the positional segment after the URL,
as in `https://cdn.test/rules.txt,Proxy`. Omitted, the policy is
`DIRECT`. The positional form holds only in the first segment after
the URL; `policy=` can be written in any segment after the URL, and
written after the positional form it prevails. Rules in the set that
match use this policy.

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
rules; omitted, it is enabled. The name and `false` are
case-insensitive.
