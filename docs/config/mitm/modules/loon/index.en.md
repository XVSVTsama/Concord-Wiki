---
description: "Concord MITM Loon plugins: [Argument] declarations, legacy
and new-style [Rewrite] lines, new-style script lines."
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

### <span class="concord-new-title">[Argument]</span>

```text
enabled = switch,true
host = input,api.example.com
```

Their values can be changed in the module settings.

### <span class="concord-new-title">[Rule]</span>

```text
DOMAIN-SUFFIX,example.com
```

The `[Rule]` line gives no policy. The policy is `DIRECT`.

### <span class="concord-new-title">[Rewrite] legacy lines</span>

```text
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
```

`{host}` is replaced by the value of the `host` argument.

### <span class="concord-new-title">[Rewrite] new-style line</span>

```text
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
```

### <span class="concord-new-title">[Script]</span>

```text
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

### <span class="concord-new-title">[MITM]</span>

```text
hostname = api.example.com, ads.example.com
```

### <span class="concord-new-title">Shared sections</span>

```text
[General]
[Rule]
[Script]
```

The Surge keys in `[General]`, the basic form of `[Rule]`, and legacy
`[Script]` lines are in [Surge modules](../surge/index.md).

### <span class="concord-new-title">#!tag</span>

```text
#!tag=<category>
```

In the metadata, `#!tag` is the category display text when there is no
`#!category`.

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
