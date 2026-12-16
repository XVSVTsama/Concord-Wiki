---
description: "Concord MITM Loon plugins: [Argument] declarations, legacy and new-style [Rewrite] lines, new-style script lines."
---

# <span class="concord-new-title">Loon plugins</span> <span class="concord-new-badge">✦ New in Concord</span> {#loon}

Loon plugins share some sections with Surge modules, and add adjustable
arguments, remote rule sets, legacy and new-style `[Rewrite]` lines, and
new-style `[Script]` lines.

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

- `[Argument]` declares the switch `enabled` and the text `host`; their
  values can be changed in the module settings.
- The `[Rule]` line gives no policy; the policy is `DIRECT`.
- The first two `[Rewrite]` lines are legacy lines: refuse the request and
  add a request header, with `{host}` replaced by the value of the `host`
  argument. The third is a new-style line: when the switch is true and the
  URL matches, `data.ads` is deleted from the response JSON.
- `[Script]` is a new-style script line with a run time of 9 every day.
- The `[MITM]` `hostname` lists `api.example.com` and `ads.example.com`.

The Surge keys in `[General]`, the basic form of `[Rule]`, and legacy
`[Script]` lines are in [Surge modules](../surge/index.md). In the metadata,
`#!tag` is the category display text when there is no `#!category`.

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

Legacy lines in `[Rewrite]` — reject actions, URL rewriting, header
actions, body actions, and mocked bodies — are in
[Rewrite (legacy syntax)](rewrite-legacy.md).

## <span class="concord-new-title">Rewrite (new syntax)</span> {#rewrite-new}

New-style lines in `[Rewrite]` — conditions, captures, actions, and
strings — are in [Rewrite (new syntax)](rewrite-new.md).

## <span class="concord-new-title">Scripts (new syntax)</span> {#script-new}

New-style script lines in `[Script]` — triggers, arguments, and `with`
options — are in [Scripts (new syntax)](script.md).
