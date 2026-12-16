---
description: "Concord MITM Stash overrides (.stoverride): the http, cron, rules, dns and other top-level keys."
---

# <span class="concord-new-title">Stash overrides (.stoverride)</span> <span class="concord-new-badge">✦ New in Concord</span> {#stash}

Top-level display keys read: `name`, `desc`, `icon`, `category`, `author`, `homepage`;
`openUrl`, `manual`, `date`, and `version` are not saved, and `arguments-version` has no effect.

`arguments` is a mapping from argument names to declarations: `type` is written `input`, `select`, or `switch`
(other values or omission are read as `input`), along with `title`, `description`, `default`,
`options` (each entry written `{value, label}` or directly as a value), and `value-type: integer`.
When all options are integers or `value-type: integer` is set, the argument is read as a number;
a `switch` without `default` defaults to `false`. Arguments whose declaration is not a mapping are skipped.
Except in display keys, `${args.<name>}` in all values is filled in before reading:
when the whole string is a single reference, the argument's type is preserved; references inside a string are filled as text;
`${args.<name>|json}` fills JSON, and `$${args.<name>}` is literal text;
undeclared references are kept as-is. Mapping keys are not filled.

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

At the top level, only `http`, `cron`, `rules`, `rule-providers`, `script-providers`,
`dns`, `hosts`, and `arguments` are read. `proxies`, `proxy-groups`, and `proxy-providers`
do not take effect, `tiles` does not take effect, and unlisted top-level keys do not take effect.

- ***`http`*** each key's value is a list. Each `mitm` entry is one host:
  without a port it is 443, `:*` means all ports, and `:<port>` restricts the port.
  Each `force-http-engine` entry is one host, as in `force-http-engine-hosts`.
  Each `url-rewrite` (or `rewrite`) entry is `<URL regex> [<replacement>] <type>`;
  types read: `reject`, `reject-200`, `reject-img`, `reject-dict`,
  `reject-array` (the replacement may be omitted or written `-`), `302`, `307`,
  `transparent`, `header` (the latter four require a replacement).
  Each `header-rewrite` entry is
  `<URL regex> request-add|request-del|request-replace|request-replace-regex <name> [value]`,
  or the same form with `response-…`; the value of `add`/`replace` takes the remaining text to the end of the line,
  and `replace-regex` is followed by `<regex> <replacement>`.
  Each `body-rewrite` entry is `<URL regex> request-<action> …` or `response-<action> …`;
  actions read: `replace-regex` (regex and replacement in pairs), `jq` (followed by a jq expression),
  `json-add`, `json-replace` (key paths and values in pairs), `json-del` (key paths);
  key paths are as in Loon. `json-add` writes only paths that are missing or `null`;
  `json-replace` and `json-del` touch only paths that are neither `null` nor `false`.
  Each `mock` entry is a mapping: `match` (URL regex, required), `text` or `base64`
  (if both are given, `base64` is taken), `status-code` (default 200),
  `headers` (names to values or value lists, overriding the default `Content-Type`).
  Each `script` entry is a mapping: `name` (required), `type` (`request`/`response`;
  other values do not take effect), `match` (URL regex, required), `require-body`, `binary-mode`,
  `max-size`, `timeout`, `argument` (a string).
  Non-list values under `http` do not take effect; among them, `ca` and `ca-passphrase` are managed by the host and are not read;
  each entry of unlisted list keys does not take effect.
- ***`cron`*** reads only the `script` list; each entry is as in `http.script`,
  with the expression given by `cron` (required); `type` and `match` are not read.
  Other keys under `cron` do not take effect.
- ***`script-providers`*** gives sources by script name: `url` or `path`
  (if both are given, `url` is taken), or `payload` (the script's full text);
  other keys such as `interval` are not read. A script that finds no provider of the same name does not take effect.
- ***`rules`*** each entry is one rule line, with syntax as in Surge's `[Rule]`.
- ***`rule-providers`*** declares rule providers by name, referenced in `rules` as
  `RULE-SET,<name>,<policy>`. `behavior` is required and reads `domain`, `ipcidr`,
  `classical`; `format` reads `yaml` (the default), `text`, `mrs`
  (`classical` cannot be paired with `mrs`). With `type: inline`, `payload` is a list:
  for `classical`, each entry is one policy-less rule; for `domain`, each entry is one domain;
  for `ipcidr`, each entry is one CIDR. With `type: http` or `type` omitted, `url` must be given;
  `interval` is the update interval in seconds. `type: file` and other types do not take effect.
- ***`dns`*** reads only `nameserver`, `default-nameserver`, `fake-ip-filter`
  (a list or a single value), and `nameserver-policy` (domains to a server or server list);
  other keys do not take effect. Server forms are as in Surge's `[General]`.
