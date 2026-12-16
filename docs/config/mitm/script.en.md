---
description: "Concord MITM scripts: QuickJS script line parameters and the http-request/http-response/rule/dns/cron/event types."
---

# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

Scripts are executed by QuickJS. Each line has the form `name = parameter,parameter,…`, with parameters as `key=value`:

- ***`type`*** script type; see below. Default `generic`
- ***`script-path`*** script path, required, relative to the resource directory (`mitm/resources/` under the home directory).
  A remote URL written in the configuration's own lines is not fetched, and that line does not take effect;
  remote URLs in module lines are fetched and saved by the [module](modules/index.md) resource mechanism
- ***`pattern`*** URL regex for HTTP scripts, required
- ***`request-head` / `response-head`*** header condition regex. `response-head` is used only for `http-response`
- ***`requires-body`*** the script needs the complete body. Allowed values `true/1/yes` and `false/0/no`;
  `binary-body-mode` and `full-header-mode` are the same
- ***`binary-body-mode`*** the body is handed to the script as bytes
- ***`full-header-mode`*** headers are handed to the script as `{field, value}` entries
- ***`max-size`*** upper limit of the body the script can read (bytes); used only for HTTP types. `-1` takes the full
  `limits.body-buffer`; unwritten or `0` means `limits.max-body-size`
- ***`cronexp`*** cron expression for the `cron` type, required
- ***`event-name`*** event name for the `event` type, required
- ***`timeout`*** timeout in seconds, may have decimals, must be positive. HTTP types default to 5 seconds, at most 60 seconds;
  task types at most 3600 seconds
- ***`argument` / `argument-json`*** argument passed to the script, a string or JSON.
  If both are written, `argument-json` wins

Allowed `type` values:

- ***`http-request`*** before the request is sent, when `pattern` matches
- ***`http-response`*** after the response returns, when `pattern` matches
- ***`rule`*** when referenced by the rule `SCRIPT,<name>,<policy>`; the script answers whether it matches with `$done({matched})`
- ***`dns`*** when a `hosts` entry references the domain by script name; answers that domain's resolution
- ***`cron`*** runs on schedule according to `cronexp`
- ***`event`*** when an event occurs: `network-changed`, `engine-started`, `profile-reloaded`
- ***`generic`*** run manually by the host

The name may be omitted (` = type=…,script-path=…`), in which case the script file name is used as the name.
Loon's legacy lines are also accepted: the type at the start of the line, then that type's value,
then comma-separated parameters, with `tag` giving the name:

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

The legacy line values are, in order, the HTTP types' `pattern`, `cron`'s `cronexp`, and `event`'s event name;
`network-changed` is equivalent to the `network-changed` event of the `event` type.
The URL regex in legacy HTTP lines is case-insensitive.

The first HTTP script whose URL and header conditions both match runs; scripts whose conditions do not hold yield to the next.
If the body exceeds the script's limit, the body passes through as-is and the script does not run.
Scripts are compiled when the configuration is read; scripts that fail to compile are rejected at that point.
Scripts with a top-level `return` run as a function body.
