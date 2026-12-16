# <span class="concord-new-title">Rules</span> <span class="concord-new-badge">✦ New in Concord</span> {#rule-remote-rule}

The basic form of `[Rule]` is as in Surge, and its lines sit before the configuration's own rules.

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

On a line whose third segment is an option or empty, the policy is `DIRECT`.

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

References a remote rule set; the policy defaults to `DIRECT`.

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

`update-interval` is the update interval in seconds.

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

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```
