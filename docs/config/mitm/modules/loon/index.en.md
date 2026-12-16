---
description: "Concord MITM Loon plugins: [Argument] declarations, legacy
and new-style [Rewrite] lines, new-style script lines."
---

# <span class="concord-new-title">Loon plugins</span> <span class="concord-new-badge">✦ New in Concord</span> {#loon}

Loon plugins share some sections with Surge modules, and add:

- `[Argument]` adjustable arguments
- `[Remote Rule]` remote rule sets
- `[Rewrite]` legacy and new-style lines
- `[Script]` new-style lines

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

`[Argument]` declares the switch `enabled` and the text `host`. Their
values can be changed in the module settings.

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

The first two `[Rewrite]` lines are legacy lines: refuse the request and
add a request header, with `{host}` replaced by the value of the `host`
argument.

### <span class="concord-new-title">[Rewrite] new-style line</span>

```text
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
```

The third is a new-style line: when the switch is true and the URL
matches, `data.ads` is deleted from the response JSON.

### <span class="concord-new-title">[Script]</span>

```text
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

`[Script]` is a new-style script line with a run time of 9 every day.

### <span class="concord-new-title">[MITM]</span>

```text
hostname = api.example.com, ads.example.com
```

The `[MITM]` `hostname` lists `api.example.com` and `ads.example.com`.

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

Argument declarations in `[Argument]` and the use of argument values are
in [Arguments](argument.md).

## <span class="concord-new-title">General aliases and differences</span> {#general-aliases}

Aliases for Surge keys in `[General]`, and differences from Surge, are in
[General aliases and differences](general.md).

## <span class="concord-new-title">Rules and remote rule sets</span> {#rule-remote-rule}

The form of rule lines in `[Rule]` and remote rule sets in
`[Remote Rule]` is in [Rules and remote rule sets](rule.md).

## <span class="concord-new-title">Rewrite (legacy syntax)</span> {#rewrite-legacy}

Legacy lines in `[Rewrite]` include:

- reject actions
- URL rewriting
- header actions
- body actions
- mocked bodies

See [Rewrite (legacy syntax)](rewrite-legacy.md).

## <span class="concord-new-title">Rewrite (new syntax)</span> {#rewrite-new}

New-style lines in `[Rewrite]` — conditions, captures, actions, and
strings — are in [Rewrite (new syntax)](rewrite-new.md).

## <span class="concord-new-title">Scripts (new syntax)</span> {#script-new}

New-style script lines in `[Script]` — triggers, arguments, and `with`
options — are in [Scripts (new syntax)](script.md).
