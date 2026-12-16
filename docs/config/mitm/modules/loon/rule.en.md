# <span class="concord-new-title">[Rule]</span> and <span class="concord-new-title">[Remote Rule]</span> <span class="concord-new-badge">✦ New in Concord</span> {#rule-remote-rule}

The basic form of `[Rule]` is as in Surge. The two additional Loon forms
are:

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- On a line whose third segment is an option or empty, the policy is
  `DIRECT`.
- A whole line written as `<rule-set URL>,<policy>[,options…]` references
  a remote rule set.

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

A line with `enabled=false` is not enabled.
