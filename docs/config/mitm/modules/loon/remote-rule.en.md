# Remote rule sets {#remote-rule}

Each line in the `[Remote Rule]` section declares a remote rule set; the line must start with an http(s) URL, followed by the policy and switch separated by commas. Policies of plugin rules likewise support `DIRECT`, the built-in `REJECT` family, or named policies; named policies are mapped through `module-policy`, and when unmapped the outbound of the same name is looked up. The parameters that may appear in a line are as follows.

### URL {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

The rule set address is the first segment of the line and cannot be omitted; lines that are not http(s) URLs fail to parse. All following parameters are written after the URL, separated by commas.

### policy {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

`policy=` specifies the policy name for the rule set, and a match inside the set uses this policy; when omitted, `DIRECT` is used. The first positional parameter immediately after the URL (without `=`) is also treated as a policy name, but only this position has that meaning. `policy=` may appear in any segment after the URL; if a positional parameter is also written, the value of `policy=` prevails.

### tag {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

`tag` is ignored and does not become the rule set's name; remote rule sets are named internally by a hash of the URL. Its order relative to `policy` and `enabled` does not affect parsing.

### enabled {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

`enabled=false` makes this line disabled and the rule set is not added to the rule list; both the key name and `false` are case-insensitive, and any other value or omission is treated as enabled.
