---
description: "Concord MITM Quantumult X snippets: filter rules, rewrites and task line forms."
---

# <span class="concord-new-title">Quantumult X snippets</span> <span class="concord-new-badge">✦ New in Concord</span> {#quantumult-x}

`[rewrite_local]`, `[filter_local]`, and `[task_local]` are read,
along with bare lines before the first section. Within the three sections, each line is recognized by its form, not divided by section name;
bare lines outside sections are read only before the first section. Lines in `[rewrite_remote]`, `[filter_remote]`, and
`[server_remote]` do not take effect; `[server_local]` and `[policy]` do not take effect,
and `[http_backend]` does not take effect. The `[mitm]` section is as Surge's `[MITM]`.

Each line is recognized by the following forms:

- ***MITM keys*** `hostname = …`, `skip_validating_cert = true`,
  `skip_src_ip = <IP>[,…]`. Each `skip_src_ip` entry is read as an excluded
  `client-source-address`; `skip_validating_cert` exempts from verification only hosts
  matched by this snippet's `hostname`; `*` entries do not count.
  `skip_dst_ip` does not take effect; `p12` and `passphrase` are managed by the host and are not read.
  Bare lines recognize only these six keys; keys such as `hostname-disabled` and `h2` are read only inside the `[mitm]` section.
- ***Filter rules*** `<type>,<payload>,<policy>[,options…]`. Types read: `host`,
  `host-suffix`, `host-keyword`, `host-wildcard`, `ip-cidr`, `ip6-cidr`,
  `geoip`, `ip-asn`, `user-agent`, corresponding to Surge's `DOMAIN` and similar types;
  `final` does not take effect. The policy `proxy` is read as `PROXY`; the rest is as Surge's `[Rule]`.
  The options `force-cellular`, `multi-interface`, `multi-interface-balance`, and
  `via-interface` are discarded; other options are as in `[Rule]`.
- ***Rewrites*** `<URL regex> url <type> …`, or
  `<URL regex> <request-header regex> url-and-header <type> …`
  (the header regex may contain spaces; the URL regex does not). Types read:
  `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` (no parameters);
  `302`, `307` (followed by one target);
  `request-header`, `response-header`, `request-body`, `response-body`
  (of the form `<regex> <type> <replacement>`, with the type written again between the two values; both values may contain spaces);
  `jsonjq-request-body`, `jsonjq-response-body` (followed by a jq expression);
  `echo-response` (of the form
  `<Content-Type>[\r\n<name>: <value>…] echo-response <file>`,
  answering with that file as the body); `script-request-header`, `script-request-body`,
  `script-response-header`, `script-response-body`, `script-echo-response`,
  `script-analyze-echo-response` (followed by a script path, taking the first field;
  those with `body` wait for the complete body, and the two `echo` kinds are read as request scripts).
- ***Tasks*** `<cron expression> <script>[,tag=<name>][,enabled=false][,img-url=<URL>]`;
  the cron expression has five or six fields, and the script must contain `.js` or `://` to be recognized as a task;
  or `event-network <script>[,parameters…]` (network-change event),
  `event-interaction <script>[,parameters…]` (manual run).
  Other `event-…` do not take effect. `enabled=false` does not take effect,
  `require-devices` makes the line not take effect, and `img-url` and unlisted parameters are ignored.
  Task timeouts are 60 seconds.

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

Unread sections and keys are as in Surge; unlisted sections do not take effect, and
unrecognizable lines inside sections such as `[rewrite_local]` do not take effect.
