---
description: "Structure, arguments, rules, rewrites, and script syntax of the Concord MITM Loon plugin module."
---

# Loon plugins {#loon}

```text
#!name=Example
[Argument]
enabled = switch,true,tag=启用
host = input,api.example.com,tag=接口域名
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

A Loon plugin places rules, rewrites, scripts, and argument declarations in several sections and attaches to Concord as a module. A plugin can write `[General]`, `[Rule]`, `[Remote Rule]`, `[Rewrite]`, `[Host]`, `[Script]`, `[MITM]`, and other sections at the same time; each line is read according to Loon syntax and then merged into the corresponding list in the configuration.

A rule without a policy is treated as `DIRECT`; when `DIRECT` or the built-in `REJECT` family is written, that policy is used directly, and other names are passed to `module-policy` for mapping, falling back to an outbound of the same name when unmapped.

## Arguments {#argument}

See [Arguments](argument.md) for the declaration and reference rules of the `[Argument]` section.

## General configuration aliases and differences {#general-aliases}

See [General configuration aliases and differences](general.md) for how each key in `[General]` corresponds to configuration fields.

## Rules {#rule-remote-rule}

See [Rules](rule.md) for the matching rules, policy omission, and options of `[Rule]` lines.

## Remote rule sets {#remote-rule}

See [Remote rule sets](remote-rule.md) for which parameters the `[Remote Rule]` section accepts and how lines are enabled.

## Rewrite (legacy syntax) {#rewrite-legacy}

See [Rewrite (legacy syntax)](rewrite-legacy.md) for legacy `[Rewrite]` actions such as `reject`, `header-add`, and `mock-response-body`.

## Rewrite (new syntax) {#rewrite-new}

See [Rewrite (new syntax)](rewrite-new.md) for `[Rewrite]` lines in the `request if … then …` and `response if … then …` forms.

## Scripts (new syntax) {#script-new}

See [Scripts (new syntax)](script.md) for the syntax of script lines such as `request`, `response`, `cron`, `generic`, and `network-changed`.
