# Local DNS mapping {#host}

The `[Host]` section points domains to IP addresses, aliases, a specified DNS server or a DNS script. The three target kinds—IP, alias and `script:`—merge into the configuration's `hosts`; targets starting with `server:` are written independently to `dns.nameserver-policy`, and the two kinds of results are kept in separate tables without overwriting each other. During lookup, exact domains come before wildcard domains; when the same domain is declared repeatedly, the later line replaces the earlier line, and entries provided by modules take priority over the configuration's own entries, rather than being tried one by one in module line order.

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
*.dev.example.com = 10.0.0.10
www.example.com = origin.example.com
private.example.com = server:1.1.1.1
dynamic.example.com = script:resolve
```

## IP mapping {#ip}

A target may contain one or several IPv4/IPv6 addresses, with multiple addresses separated by commas. Domain aliases cannot be mixed into the list; `lan` is a special single-value target meaning the LAN address where this machine is located.

## Wildcards {#wildcard}

Domain entries may use two wildcard forms, `*.example.com` and `+.example.com`. The former covers only the next level of subdomains and does not include `example.com` itself; the latter covers both `example.com` itself and subdomains of any depth. `*` or `+` must occupy a label by itself and cannot be embedded in other characters; `?` is not supported, and `*example.com` is an invalid form.

## Alias {#alias}

If the value itself is another hostname, it is treated as an alias: that name continues to be looked up in the current `hosts` table until an address is resolved. If an alias chain forms a cycle, loading the configuration reports an error directly. An alias must occupy the entire value and cannot be written on the same line with an IP address or `server:`.

## Specified DNS server {#server}

When the value starts with `server:`, the colon is followed by a DNS server whose syntax is the same as `dns-server` in `[General]`; IP addresses, `IP:port`, `system`/`syslib`, encrypted DNS URLs and similar forms are available. This entry goes into the configuration's `dns.nameserver-policy`, not into `hosts`. `server:` can likewise only be the sole value and cannot be concatenated with other targets.

```text
example.com = server:8.8.8.8
local-device = server:system
```

## DNS script {#script}

`script:<name>` points to a declared `dns` script; the script may be written in this module's `[Script]` section or come from the configuration itself. This entry is written to the configuration `hosts`, and during lookup the script of the same name provides the answer. If no corresponding script declaration is found, the entry is removed and a warning record is left at the same time.

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=resolve.js
```