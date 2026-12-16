---
description: "Concord MITM Loon plugins: [Argument] declarations, legacy and new-style [Rewrite] lines, new-style script lines."
---

# <span class="concord-new-title">Loon plugins</span> <span class="concord-new-badge">✦ New in Concord</span> {#loon}

```text
#!name=Example
[Argument]
enabled = switch,true,tag=Enable
host = input,api.example.com,tag=API host
[Rule]
DOMAIN-SUFFIX,example.com
[Rewrite]
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
[MITM]
hostname = api.example.com, ads.example.com
```

Argument values can be changed in the module settings, and `{host}` is replaced by the value of the `host` argument; a `[Rule]` line without a policy has the policy `DIRECT`. The Surge keys in `[General]`, the basic form of `[Rule]`, and legacy `[Script]` lines are in [Surge modules](../surge/index.md); when the metadata has no `#!category`, `#!tag=<category>` is the category display text.

## <span class="concord-new-title">Arguments</span> {#argument}

See [Arguments](argument.md).

## <span class="concord-new-title">General aliases and differences</span> {#general-aliases}

See [General aliases and differences](general.md).

## <span class="concord-new-title">Rules</span> {#rule-remote-rule}

See [Rules](rule.md).

## <span class="concord-new-title">Remote rule sets</span> {#remote-rule}

See [Remote rule sets](remote-rule.md).

## <span class="concord-new-title">Rewrite (legacy syntax)</span> {#rewrite-legacy}

See [Rewrite (legacy syntax)](rewrite-legacy.md).

## <span class="concord-new-title">Rewrite (new syntax)</span> {#rewrite-new}

See [Rewrite (new syntax)](rewrite-new.md).

## <span class="concord-new-title">Scripts (new syntax)</span> {#script-new}

See [Scripts (new syntax)](script.md).
