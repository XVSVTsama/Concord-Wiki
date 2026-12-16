---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts and Surge/Loon/Stash/Quantumult X module formats."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

`mitm` enables HTTPS interception. Hosts matched by `hostname` have their TLS decrypted and their HTTP requests and responses read.
Plaintext HTTP is handled the same way. Unmatched connections are forwarded as-is, without decryption.
For the order of the stages, see "Rewrite lines" below.

Decryption requires the device to trust Concord's CA. When the CA is not trusted, HTTPS is forwarded as-is and only plaintext HTTP is handled
(see `decrypt-tls` below). Forged leaf certificates are valid for 45 days, take effect 1 hour early, and are
reissued after 15 days. A generated CA is valid for 10 years.

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "*.example.com"
    - "-ads.example.com"
  skip-server-cert-verify: false
  h2: false
  url-rewrite:
    - '^https://ads\.example\.com/ _ reject'
  header-rewrite:
    - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
  body-rewrite:
    - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
  map-local:
    - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

Each item in each list is one rule line; blank lines and lines starting with `#` are ignored. Lines that cannot be understood are skipped,
and the load report points out the line number and reason with a `mitm_line` warning; the other lines take effect as usual.
In a `hostname` line, an entry that cannot be understood is skipped alone and the other entries take effect as usual;
`client-source-address` keeps the entries before the erroneous one and does not read those after it.
If the whole `mitm` section cannot be understood, MITM is disabled.

## Fields

### enable

Enable MITM. Disabled by default.

Allowed values: `true/false`. Default `false`

### <span class="concord-new-field">hostname</span>

List of hosts to decrypt. Default empty. For the syntax, see below.

### <span class="concord-new-field">hostname-disabled</span>

Entries removed from the merged `hostname`, matched verbatim, counting the exclusion marker and port as well.
Entries covered only by it are unaffected. Default empty.

```{.yaml linenums="1"}
mitm:
  hostname-disabled: []
```

### skip-server-cert-verify

Do not verify upstream server certificates. Disabled by default.

Allowed values: `true/false`. Default `false`

### <span class="concord-new-field">skip-server-cert-verify-hostname</span>

When `skip-server-cert-verify` is off, the list of hosts individually exempted from verification. Same syntax as `hostname`. Default empty.

```{.yaml linenums="1"}
mitm:
  skip-server-cert-verify-hostname: []
```

### <span class="concord-new-field">client-source-address</span>

Decrypt only for clients from these source addresses or CIDRs; a `-` prefix means exclusion. Empty means all clients.

```{.yaml linenums="1"}
mitm:
  client-source-address: []
```

### <span class="concord-new-field">auto-quic-block</span>

Enabled by default. When TLS can be decrypted and the source satisfies `client-source-address`,
new UDP flows to hosts and ports matched by `hostname` are dropped, without checking whether the payload is QUIC,
forcing clients to fall back to decryptable TCP/TLS. `hostname` entries without a port cover only ports 80 and 443.

```{.yaml linenums="1"}
mitm:
  auto-quic-block: true
```

### <span class="concord-new-field">url-rewrite</span>

URL rewrite lines. Default empty. See below.

### <span class="concord-new-field">header-rewrite</span>

Request/response header rewrite lines. Default empty. See below.

### <span class="concord-new-field">body-rewrite</span>

Request/response body rewrite lines. Default empty. See below.

### <span class="concord-new-field">map-local</span>

Lines answering requests directly with local data. Default empty. See below.

### <span class="concord-new-field">request-body-mock</span>

Lines replacing the request body with local data; same parameters as `map-local`, but without `status-code`. Default empty.

```{.yaml linenums="1"}
mitm:
  request-body-mock: []
```

### <span class="concord-new-field">script</span>

QuickJS script lines. Default empty. See below.

### <span class="concord-new-field">decrypt-tls</span>

When off, HTTPS is forwarded as-is and only plaintext HTTP is handled. Unset by default;
usually written by the host application according to the CA trust state.

```{.yaml linenums="1"}
mitm:
  # decrypt-tls: false
```

### <span class="concord-new-field">ca-fingerprint</span>

Fingerprint of the CA verified by the host; TLS is decrypted only with this CA. Default empty; usually written by the host application.

```{.yaml linenums="1"}
mitm:
  ca-fingerprint: ""
```

### h2

Offer HTTP/2 to clients. Disabled by default. Always offered to servers.

Allowed values: `true/false`. Default `false`

### <span class="concord-new-field">limits</span>

Resource limits. Default empty. See below.

### <span class="concord-new-field">modules</span>

List of active modules. Default empty. See below.

### <span class="concord-new-field">module-policy</span>

Mapping from module policy names to configuration outbound names. Default empty. See the module example below.

### <span class="concord-new-field">module-language</span>

Language read by module requirement evaluation. Default empty.

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

### <span class="concord-new-field">hostname syntax</span>

Each line is comma-separated host entries. Entries are wildcard patterns (`*`, `?`), case-insensitive:

- A `-` prefix means exclusion, as in `-ads.example.com`;
- A `:port` suffix restricts the entry to that port, as in `api.example.com:8443`; IPv6 addresses use square brackets;
- `<ip-address>`, `<ipv4-address>`, and `<ipv6-address>` mean servers connected to directly by IP address, with no SNI name;
- `<simple-hostname>` means a name without dots;
- Token entries carry no port and can likewise be excluded with `-`;
- A trailing `.` is ignored; `api.example.com.` is the same as `api.example.com`;
- A bare IPv6 address (multiple `:`) does not restrict the port; use square brackets to restrict the port, as in `[fd7a::1]:8443`.

Each `client-source-address` line is comma-separated addresses or CIDRs, with `-` prefix exclusion.
Under TUN, local applications' source is the TUN address, so a list naming only other clients will not decrypt local traffic.

## <span class="concord-new-field">Rewrite lines</span>

Fields within a line are separated by spaces; a fragment in double quotes is one field. URL patterns and all regexes are regular expressions.

A request passes in order through request header rewrite, URL rewrite and Map Local, request body mock, request body rewrite, and request scripts.
A response passes in order through response header rewrite, response body rewrite, and response scripts.

`header-rewrite`, `body-rewrite`, `map-local`, and HTTP scripts can carry a header condition after the URL:
`request-head <regex>`; response rules can also carry `response-head <regex>`.
The condition matches the whole header text: the request line or status line first, then one `Name: value` per line, with CRLF line endings.
Rules for each stage are selected at the start of the stage; rewrites within a stage do not change what the conditions see.

### <span class="concord-new-field">url-rewrite</span>

```text
<URL regex> <replacement URL> [header|302|307]
<URL regex> [replacement URL] <reject action>
<URL regex> <reject action> _
<URL regex> url <action> [replacement URL]
<URL regex> <header regex> url-and-header <action> [replacement URL]
```

`header`, `302`, and `307` require a replacement URL. Reject actions do not need a replacement URL;
writing `_` as a placeholder also works. The replacement URL can reference capture groups: `$1`, `${name}`, `$&` (the whole match),
`$$` (a literal `$`).

- ***`header`*** the default action; rewrites the request URL and continues sending
- ***`302`***, ***`307`*** redirect to the replacement URL with that status code
- ***`reject`*** reject the request
- ***`reject-200`*** answer with a 200 empty response
- ***`reject-img`*** (or `reject-tinygif`) answer with a 1×1 GIF
- ***`reject-dict`*** answer `{}`
- ***`reject-array`*** answer `[]`
- ***`url-and-header`*** after the URL matches, match the request headers with the header regex; execute only if both match

### <span class="concord-new-field">header-rewrite</span>

```text
[http-request|http-response] <URL regex> [request-head <regex>] [response-head <regex>] <action> …
```

The default is `http-request`. Actions:

- ***`header-add <name> <value>`*** add a header
- ***`header-replace <name> <value>`*** replace a header value
- ***`header-del <name>`*** delete a header
- ***`header-replace-regex <name> <regex> <replacement>`*** regex-replace a header value
- ***`header-text-replace <regex> <replacement>`*** regex-replace the whole header text;
  the method, path, status, and headers can be changed. The request target host, `Content-Length`, and `Transfer-Encoding`
  cannot be changed. If the replacement result is not a valid header, the original is kept

`Content-Length` and `Transfer-Encoding` cannot be rewritten with single-header actions.
The values of `header-add` and `header-replace` take all remaining text to the end of the line and may contain spaces.
Action names and `http-request`/`http-response` are case-insensitive.

### <span class="concord-new-field">body-rewrite</span>

```text
http-request|http-response <URL regex> [header conditions…] <body regex> <replacement> [<body regex> <replacement> …]
http-request-jq|http-response-jq <URL regex> [header conditions…] <jq expression>
```

The regex form matches multiline, giving patterns and replacements in pairs. The jq form transforms a JSON body with a jq expression.
If the expression times out (5 seconds) or the output nests 128 levels deep, the body passes through as-is.

### <span class="concord-new-field">map-local and request-body-mock</span>

```text
<URL regex> [request-head <regex>] data-type=<type> data=<data> [status-code=<code>] [header=<headers>]
```

Allowed `data-type` values: `text/json/base64/tiny-gif/file`:

- ***`text`*** text body; default `Content-Type` is `text/plain; charset=utf-8`
- ***`json`*** text body; default `Content-Type` is `application/json`
- ***`base64`*** base64-encoded body; default `Content-Type` is `application/octet-stream`
- ***`tiny-gif`*** 1×1 GIF; `data` is unused; default `Content-Type` is `image/gif`
- ***`file`*** the default; a file name in the resource directory. `Content-Type` is inferred from the extension,
  or `application/octet-stream` if unknown

Without `data-type`, the data is read as `file`. `status-code` defaults to 200; allowed values are 200–999.
`header` gives the response headers: if it contains `:`, multiple `Name: value` entries are separated by `|`;
otherwise it is base64-decoded and separated by newlines.
If the headers give no `Content-Type`, the default above is used.

`request-body-mock` takes the same parameters, but without `status-code`.
The first matching line sends its data upstream as the request body, including for requests that originally had no body.
`header` is overlaid onto the request headers. Subsequent request body rewrites and request scripts see the replaced body.

## <span class="concord-new-field">Scripts</span>

Scripts are executed by QuickJS. Each line has the form `name = parameter,parameter,…`, with parameters as `key=value`:

- ***`type`*** script type; see below. Default `generic`
- ***`script-path`*** script path, required, relative to the resource directory (`mitm/resources/` under the home directory).
  A remote URL written in the configuration's own lines is not fetched, and that line does not take effect;
  remote URLs in module lines are fetched and saved by the module resource mechanism (see Modules below)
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

## <span class="concord-new-field">Modules</span>

Concord reads four module formats directly: Surge `.sgmodule`, Loon plugins, Quantumult X snippets, and
Stash `.stoverride`. A module takes effect once listed in the configuration through `mitm.modules`:

```{.yaml linenums="1"}
mitm:
  enable: true
  modules:
    - name: example
      path: example.sgmodule
      arguments:
        key: value
    - name: inline-example
      text: |
        [MITM]
        hostname = %APPEND% *.example.com
      enabled: true
  module-policy:
    Proxy: proxy-group-name
```

The `modules` entry fields are as follows. `path` and `text` have no defaults:

- ***`name`*** module name, default empty. Unique among modules; modules with duplicate names do not take effect
- ***`path`*** module file path, relative to the `mitm/` directory under the home directory
- ***`text`*** the module's full text, an alternative to `path`. If both are given, `text` wins
- ***`arguments`*** module arguments, default empty
- ***`attachments`*** mapping from relative paths referenced by the module to files in the resource directory, default empty
- ***`enabled`*** enabled by default. When off, the module is only read to keep its files; it does not take effect and remote files are not fetched

The format is recognized by content, not by file name. A file with no line of the form `[…]` that can be read as YAML
and whose top level contains one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, or
`hosts` is Stash. Everything else is read as sectioned text, defaulting to Surge;
the presence of one of `[Rewrite]`, `[Argument]`, `[Remote Rule]`, or `[Plugin]` identifies Loon;
the presence of one of `[rewrite_local]`, `[filter_local]`, `[task_local]`,
`[rewrite_remote]`, `[filter_remote]`, or `[server_remote]`,
or a recognizable Quantumult X bare line before the first section, identifies Quantumult X;
if both kinds of markers are present, the last one to appear wins.
Sectioned text is read by section name, not gated by the recognition result:
Surge sections likewise take effect in Loon plugins, and `[MITM]` likewise takes effect in Quantumult X snippets;
the alias keys of each format below are likewise read by section, regardless of the recognition result.
Section names and the keys of `key = value` are case-insensitive.

In sectioned text, blank lines and lines starting with `#`, `;`, or `//` are ignored.
`#!name`, `#!desc`, `#!author`, `#!icon`, `#!homepage`, `#!category`,
`#!system`, and `#!arguments-desc` are display-only, taking the first non-empty value, with `\n` in values read as a newline;
`#!system` does not disable the module. `#!requirement` is a requirement expression;
if it does not hold or cannot be understood, the whole module does not take effect. Expressions can use `&&`/`AND`, `||`/`OR`,
`!`/`NOT`, parentheses, and the comparisons `=`, `==`, `!=`, `<>`, `>`, `<`, `>=`, `=>`,
`<=`, `=<`, `BEGINSWITH`, `CONTAINS`, `ENDSWITH`, `LIKE` (`*`, `?` wildcards), and
`MATCHES` (regex, whole-string match). The variable `SYSTEM` is `macOS`, `iOS`, `tvOS`,
or empty (other systems); `LANGUAGE` is `module-language`;
`CORE_VERSION` is judged as `6010000`;
`SYSTEM_VERSION`, `DEVICE_MODEL`, and `DEVICE_NAME` are empty strings; unknown variables cannot be understood.
A single line can also carry a requirement: `#!REQUIREMENT <expression> <line>` at the start of the line
(the expression is wrapped in double quotes if it contains spaces), or ` #!REQUIREMENT <expression>`,
` //!REQUIREMENT <expression>`, ` #!IOS-ONLY`, ` #!MACOS-ONLY`, or ` #!TVOS-ONLY` at the end of the line
(system markers can also start with `//!`);
lines whose requirement does not hold or cannot be understood do not take effect.

### <span class="concord-new-field">Surge (.sgmodule)</span>

Arguments are declared by `#!arguments=name:default,…`; the default may be omitted,
and is a switch when it is `true`/`false`, otherwise text. `{{{name}}}` in lines is
replaced before the line is read with the value given in `arguments` or the default; undeclared placeholders are kept as-is.

```text
#!name=Example
#!arguments=host:api.example.com,on:true
[General]
always-real-ip = %APPEND% *.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

The following sections are read: `[General]`, `[Host]`, `[Rule]`, `[IP Rewrite]`,
`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`,
`[MITM]`, `[Script]`, `[Ruleset <name>]`.

- ***`[General]`*** reads only `force-http-engine-hosts` (matched plaintext HTTP
  goes through the HTTP engine, TLS is not decrypted; host syntax as in `hostname`), `dns-server`,
  `encrypted-dns-server`, `skip-proxy`, `tun-excluded-routes`,
  `tun-included-routes`, and `always-real-ip`; other keys do not take effect.
  Values are comma-separated lists. `%INSERT%` goes before the corresponding configuration list,
  `%APPEND%` after it, and unmarked values replace the corresponding configuration list;
  `force-http-engine-hosts` and `tun-included-routes` ignore markers and always append.
  DNS servers are written as an IP (optionally with a port; IPv6 in square brackets), `system`/`syslib`,
  or a URL with the `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`, `dhcp`, or
  `rcode` scheme; if one entry cannot be understood, the whole line does not take effect.
  When both `dns-server` and `encrypted-dns-server` are given,
  the encrypted one becomes `dns.nameserver` and the plaintext one becomes `dns.default-nameserver`;
  when only one is given, it becomes `dns.nameserver`. `skip-proxy` is the proxy bypass list,
  `always-real-ip` is the fake-ip filter list, and
  `tun-*-routes` are written as CIDRs or single IPs (read as /32, /128).
- ***`[Host]`*** each line is `domain = target`. The target is comma-separated IPs or alias domains,
  or `server:<DNS server>` (that domain's `nameserver-policy`),
  or `script:<script-name>` (resolved by that `dns` script). For the same domain, later lines override earlier ones.
- ***`[Rule]`*** each line is `type,payload,policy[,options…]`; `//`, `#`, and `;` comments
  after a space at the end of the line are ignored, and a payload in double quotes may contain commas.
  Types read: `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-WILDCARD`,
  `DOMAIN-REGEX`, `IP-CIDR`, `IP-CIDR6`, `SRC-IP`, `SRC-IP-CIDR`,
  `DEST-PORT`, `DST-PORT`, `SRC-PORT`, `IN-PORT`, `PROCESS-NAME`,
  `PROCESS-PATH`, `GEOIP`, `IP-ASN`, `GEOSITE`, `NETWORK` (`TCP`/`UDP`),
  `URL-REGEX`, `USER-AGENT`, `SCRIPT`, `RULE-SET`, `DOMAIN-SET`,
  and the logic rules `AND`/`OR`/`NOT` (`AND,((type,payload),(type,payload))`,
  `NOT` takes only one) and `PROTOCOL` (`TCP`/`UDP`; `QUIC` is read only inside logic rules,
  as UDP). IP payloads may omit the prefix length. Ports are written as a single value, `80-90`, `80/443`,
  or `>=8000`, `>8000`, `<=8000`, `<8000`.
  Policies are written as `DIRECT`, `REJECT`, `REJECT-DROP`, `REJECT-NO-DROP`,
  `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`,
  `REJECT-200`, `REJECT-VIDEO`, or a name mapped through `module-policy`.
  Options read: `no-resolve`, `extended-matching` (the domain also matches the SNI and Host header),
  `pre-matching` (accepted, no effect), `requires-resolve` (only for `SCRIPT` rules);
  other options are ignored. `FINAL` and `MATCH` do not take effect;
  `CELLULAR-RADIO`, `CELLULAR-CARRIER`, `SUBNET`, `DEVICE-NAME`,
  `MAC-ADDRESS`, `HOSTNAME-TYPE`, and unlisted types do not take effect.
  The payload of `RULE-SET`/`DOMAIN-SET` is written as a URL (optionally with `update-interval=<seconds>`,
  a negative number read as 0, meaning no updates; `DOMAIN-SET` is one domain per line), a built-in set `LAN`/`SYSTEM`,
  a `[Ruleset <name>]` section name (matched verbatim),
  or a relative path given by `attachments`; otherwise the line does not take effect.
- ***`[Ruleset <name>]`*** each line is one policy-less rule, with the same types as `[Rule]`;
  `no-resolve` is kept. `RULE-SET` and `DOMAIN-SET` inside the section do not take effect.
- ***`[IP Rewrite]`*** each line is `address[/prefix] = reject` or `= drop`,
  read as reject and silent drop respectively. `reflect` and other actions do not take effect.
- ***`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`***
  line syntax as in `url-rewrite`, `header-rewrite`, `body-rewrite`, and `map-local` above.
  URL rewrite lines whose replacement contains `{{{GATEWAY_ADDRESS}}}` do not take effect.
- ***`[MITM]`*** reads only `hostname`, `hostname-disabled`, `h2`,
  `skip-server-cert-verify`, and `client-source-address`; other keys do not take effect.
  `%INSERT%` lines of `hostname` go after the configuration `hostname` and
  before other modules' appended lines; `%APPEND%` and unmarked lines follow the configuration lines;
  markers on `hostname-disabled` and `client-source-address` do not affect position.
  `h2` and `skip-server-cert-verify` recognize only `true` (case-insensitive);
  other values do not change the current state. `skip-server-cert-verify` exempts from verification only hosts
  matched by this module's `hostname`; `*` entries do not count, and other entries apply as usual.
  `ca-p12`, `ca-passphrase`, `ca-keystore-name`, `keystore`, `p12`, and
  `passphrase` are managed by the host and are not read.
- ***`[Script]`*** line syntax as in `script` above; types read: `http-request`,
  `http-response`, `cron`, `event`, `generic`, `rule`, `dns`;
  `event` recognizes only `network-changed`, `engine-started`, and `profile-reloaded`;
  other events do not take effect. Lines with `enable=false` or `enabled=false` do not take effect.

`[Proxy]`, `[Proxy Group]`, `[proxy-groups]`, and `[proxies]` do not take effect.
App-specific sections such as `[Panel]`, `[Ponte]`, `[DHCP]`, `[SSID Setting]`, `[MTProto]`,
`[Snell Server]`, `[Replica]`, `[Tiles]`, `[Keystore]`, `[WireGuard]`,
`[WireGuard <name>]`, and `[Tailscale <name>]`, and unlisted sections, do not take effect.

### <span class="concord-new-field">Loon plugins</span>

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
  `<regex> url …` is read as a `url-rewrite` line above;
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
Legacy script lines are as in the Loon legacy lines under `script` above;
their `argument=[{name},{name}]` or `argument={name,name}` takes arguments by name, preserving types.

Unread sections and keys are as in Surge; unlisted keys in `[General]` and `[MITM]` do not take effect.

### <span class="concord-new-field">Quantumult X snippets</span>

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

### <span class="concord-new-field">Stash overrides (.stoverride)</span>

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
  For the three list keys, an end-of-line comment `#!append` places entries after the corresponding configuration list,
  `#!replace` replaces the corresponding configuration list, and no comment places them before it.
- ***`hosts`*** domains to a target or target list; targets are as in Surge's `[Host]`.

Module rules go before the configuration's own rules, in module order; module rule sets become rule providers.
Module MITM rewrite lines and script lines follow the configuration's own lines, in module order.

`module-policy` maps module policy names to configuration outbounds. Unmapped names are taken as outbounds of the same name;
module rules that find no outbound are omitted. Modules that cannot be understood do not take effect, and the configuration loads as usual.

Remote files referenced by modules (scripts, Map Local files, jq files, and the like) are fetched by the core in the background
and saved in `mitm/resources/` in files named by content. Lines whose files are not ready take effect once ready;
a failed fetch keeps the previously saved file. At most four modules fetch at the same time.
When MITM is off, nothing is fetched, and there is no scheduled refetching.

## <span class="concord-new-field">limits</span>

Positive fields in `limits` override the defaults; zero or negative values keep the defaults. The defaults are the same on all platforms.

- ***`script-concurrency`*** default `4`. Engine-level script concurrency, shared by HTTP, task, and hook scripts
- ***`max-body-size`*** default `10 MiB`. Body processing limit (bytes).
  Oversized responses pass through as-is, except when a module line carries its own `max-size`
- ***`body-buffer`*** default `80 MiB`. Shared buffer pool for request/response bodies.
  When unwritten, taken as `2 × script-concurrency × max-body-size`, and not less than `max-body-size`
- ***`script-memory`*** default `480 MiB`. Total QuickJS heap;
  the per-slot limit is this divided by `script-concurrency`.
  When unwritten, taken as `12 × script-concurrency × max-body-size`
- ***`capture-entries`*** default `2000`. Upper limit of retained HTTP capture records
- ***`capture-bytes`*** default `64 MiB`. Upper limit of captured body bytes
- ***`certificate-cache`*** default `1024`. LRU capacity of forged leaf certificates
- ***`max-sessions`*** default `0` (unlimited). Upper limit of concurrent decrypted TLS sessions; connections over the limit are forwarded as-is

Fixed script limits: `$persistentStore` totals 8 MiB, with a single value at most 4 MiB.
`console.log` keeps at most 200 lines for manual runs. `$httpClient` follows at most 20 redirects;
`timeout` defaults to 5 seconds, counted in seconds below 300 and in milliseconds at 300 and above.
