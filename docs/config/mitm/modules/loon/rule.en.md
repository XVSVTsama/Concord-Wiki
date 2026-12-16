# <span class="concord-new-title">Rules</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#rule-remote-rule}

The basic form of `[Rule]` is as in Surge, and the lines sit before the configuration's own rules.

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

The third segment holds an option or is left empty.

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,tag=Example
```

References a remote rule set.

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

With the policy omitted, the policy is `DIRECT`.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy,no-resolve
```

`update-interval` is the update interval in seconds; a negative value means no update, and omitted it is the host default. `no-resolve` on the same line means a match does not trigger DNS resolution.
