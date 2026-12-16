---
description: "Concord MITM Loon plugins: legacy and new-style [Rewrite] lines and argument declarations."
---

# <span class="concord-new-title">Loon plugins</span> <span class="concord-new-badge">✦ New in Concord</span> {#loon}

Beyond the Surge sections, `[Rewrite]`, `[Argument]`, and `[Remote Rule]` are also read;
`[Plugin]` is used only to recognize the format, and its lines are not read. `#!tag` serves as the
category display when there is no `#!category`.

Each `[Argument]` line declares one argument:
`name = input|select|switch[,values…][,type=string|number|boolean][,tag=<label>][,desc=<description>]`.
The first value of `select` is the default, as is the first value of `input`;
`switch` takes only `true`/`false` and defaults to `false` with no value.
`type=number` is used only for `input`/`select`, `type=boolean` only for `switch`;
the values of `tag` and `desc` may contain commas. Lines whose control or type cannot be understood do not take effect.
In legacy lines and Surge section lines, `{name}` and `${name}` are replaced with the argument value before the line is read
(`{{{name}}}` is replaced first, as in Surge); undeclared placeholders are kept as-is.

`[General]` also recognizes aliases: `doh-server`, `doh3-server`, and `doq-server`
as `encrypted-dns-server`, `bypass-tun` as `tun-excluded-routes`,
`include-tun` as `tun-included-routes`, and `real-ip` as `always-real-ip`.
Unmarked lists go after the corresponding configuration list instead of replacing it;
when `dns-server` and encrypted DNS are both given, they are merged into `dns.nameserver`.
DNS servers can also be written as `h3://…`, read as HTTP/3 DoH.
`[Rule]` may omit the policy (when the third segment is an option or empty, it is `DIRECT`),
and a whole line may be written as `<rule-set URL>,<policy>[,options…]`.
Each `[Remote Rule]` line is `<URL>[,<policy>][,policy=<policy>][,tag=<name>][,enabled=false]`;
with no policy it is `DIRECT`, `enabled=false` does not take effect, and other parameters are ignored.

Legacy `[Rewrite]` lines are split into fields by spaces; fragments in double quotes, or in single quotes at the start of the line or after `=`,
are one field: `<URL regex> [-|_] <action> <values…>`. Actions read:

- `reject`, `reject-drop`, `reject-no-drop`, `reject-200`, `reject-img`,
  `reject-tinygif`, `reject-dict`, `reject-array`, `reject-video`;
- `302`, `307`, `header`, written as `<regex> <action> <target>` or
  `<regex> <target> <action>`; writing only `<regex> <target>` is read as `header`;
  `<regex> url …` is read as in [Rewrite lines](../rewrite.md#url-rewrite);
- `header-add`, `header-del`, `header-replace`, `header-replace-regex`,
  optionally with a `request-`/`response-` prefix (without one, request headers).
  One line can hold several groups: `header-add <name> <value> <name> <value>`;
  each `header-replace-regex` group is `<name> <regex> <replacement>`, each `header-del` group one name;
- `body-replace-regex <regex> <replacement> …` (in pairs),
  `body-json-jq <jq expression>` (takes the remaining text to the end of the line),
  optionally with a `request-`/`response-` prefix;
- `body-json-add`, `body-json-replace` (`<key-path> <value> …` in pairs),
  `body-json-del` (`<key-path> …`), optionally with a `request-`/`response-` prefix.
  Key paths are dot-separated, `[n]` takes an array item, and a `$` prefix is allowed;
  values are read as JSON, or as strings if they cannot be understood; `\x20` is read as a space;
- `mock-request-body`, `mock-response-body`, followed by `key=value` parameters:
  `data-type`, `data`, `data-path` (a file), `mock-data-is-base64=true`;
  responses may also carry `status-code` (200–599). `data-type` defaults to `text`;
  allowed values are `json`, `text`, `text/event-stream`, `css`, `html`, `javascript`,
  `plain`, `png`, `gif`, `jpeg`, `tiff`, `svg`, `mp4`, `form-data`.

`[Rewrite]` and `[Script]` also read new-style lines. Rewrite lines have the form
`request if <condition> then <action>[ | <action>…]`, and likewise for `response`;
script lines have the form `request if <condition> then script("<path>"[, <argument>]) [with <options…>]`,
and the trigger can also be written `response if …`, `cron "<expression>"`, `generic`, or `network-changed`
(the latter three followed by `then script(…)`).
A condition is `${variable} == <value>` or `${variable} ~= /<regex>/[ims]`
(the regex can also be given by a string argument),
combined with `&&`, `||`, and parentheses. Variables read: `${url}`, `${request.method}`,
`${response.status}` (only for `response` lines),
`${request.header['<name>']}`, `${response.header['<name>']}`,
or a declared argument name; argument conditions are evaluated at load time, and if they do not hold the whole line does not take effect.
A header `== null` means the header does not exist; the status is compared numerically.
Mixing URL and headers, or request headers and response headers, inside `||` or a parenthesized group makes the whole line not take effect.
After `~=`, `as <name>` can capture; `${<name>.<group-number>}` can be used only in
the replacement strings of `url.replace`/`redirect`; writing `${url}`,
`${request.…}`, `${response.…}`, or a capture anywhere else in a template makes the whole line not take effect.

```text
[Argument]
enabled = switch,true,tag=Enable
[Rewrite]
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads") | response.header.set("Cache-Control", "no-store")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

New-style actions read: `url.replace("<target>")`, `redirect(302|307, "<target>")`,
`reject(<status-code>[, "<body>"])`, `reject_img`, `reject_dict`, `reject_array`,
`reject_video` (the latter four take only a status code, 200–599),
`request.header.add/set/del/replace` and `response.header.…`
(`add`/`set` take a name and value, `del` a name, `replace` a name, regex, and replacement),
`request.body.replace` and `response.body.replace` (regex, replacement),
`request.json.add/replace/delete` and `response.json.…`
(key paths as in the legacy form; values can be strings, numbers, `true`/`false`/`null`,
backtick-quoted JSON, or arguments),
`request.json.jq`, `response.json.jq` (jq expression),
`request.json.jq_file`, `response.json.jq_file` (jq file),
`request.body.mock`, `response.body.mock`, and `…mock_file`
(content type, data or file; responses may also carry a status code, after which a base64 marker may follow;
requests may carry only the base64 marker; content types as in the legacy `data-type`).
`request.…` actions are used only on `request` lines, `response.…` only on `response` lines;
the conditions of `url.replace`, `redirect`, and `reject…` must not test the response.
A response mock can appear only alone or on the same line as `response.header.…`, and its condition must not test the response.
The arguments of header, JSON, and body replacement actions can be written as equal-length arrays, giving several groups at once.
In double-quoted strings, `${argument-name}` is filled with the argument value, `\n`, `\r`, and `\t` are read as escapes,
and `\${` is a literal `${`; backtick strings are taken as-is, with two backticks read as one.

A new-style script's path is a fixed string; arguments are not filled into it. The argument is written as a string,
or as `{${name}, ${name}}` to take declared arguments by name, preserving types; arguments without values are `null`.
`with` options read: `enable`, `debug`, `tag`, `img_url`, `timeout`;
HTTP scripts also read `requires_body` and `binary_body_mode`;
`debug` and `img_url` are read with no effect, and unlisted options make the whole line not take effect.
With `enable=false` or a false switch argument, the line does not take effect.
Timeouts default to 20 seconds for HTTP scripts and 300 seconds for task scripts.
A response script's condition must test the URL in every match case, and the condition must not capture.
Legacy script lines are as in the Loon legacy lines under [Scripts](../script.md);
their `argument=[{name},{name}]` or `argument={name,name}` takes arguments by name, preserving types.

Unread sections and keys are as in Surge; unlisted keys in `[General]` and `[MITM]` do not take effect.
