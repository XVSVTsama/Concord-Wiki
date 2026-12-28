---
description: "Concord configuration recipes: combine a source profile, a script and JSON Pointer patches into the final profile with compose."
---

# Configuration Recipes

A configuration recipe (`compose`) takes a source profile (such as a subscription file), runs an optional script and applies patches in order, and produces the final profile handed to the core.

A YAML file whose only top-level key is `compose` is a recipe. A recipe never overwrites the source file it reads.

## File Structure

`compose` must be the only top-level key of a recipe file; putting `compose` beside other keys in the same file is refused. Relative paths inside a recipe are read from the recipe file's directory; a recipe sent over the control connection reads relative paths from the home directory.

## source

The source profile and what it may set. The permissions are applied once, after the script's output when there is one, or directly to the source when there is no script.

```{.yaml linenums="1"}
compose:
  source:
    path: subscription.yaml   # source profile path
    inbounds: true            # default
    system: true              # default
```

### source.path

Required; the path of the source profile. A zero-byte source file fails the recipe.

### source.inbounds

Default `true`. When `false`, the entries that accept connections are turned off in the script's output (or in the source without a script): `listeners` and `tunnels` become empty lists, `ss-config` and `vmess-config` become empty strings, `tuic-server` becomes `{"enable": false}` (only when the key is present), and `mesh.tailscale.inbound` is removed. `port`, `socks-port`, `mixed-port`, `redir-port`, `tproxy-port`, `dns.listen` and `external-controller` keep their values. The patch applies afterwards, and what it writes is not subject to this restriction.

### source.system

Default `true`. When `false`, `iptables` becomes `{"enable": false}`, `ntp.write-to-system` becomes `false`, and `tls.custom-certificates` and `tls.custom-certifactes` are removed; if the `tls` section is an empty mapping afterwards, that section is removed as well. The patch applies afterwards, and what it writes also stays.

## script

Optional; a script run over the source.

```{.yaml linenums="1"}
compose:
  script: rename.js
```

The script runs before the source permissions are applied. `main(config)` takes the source as JSON before those permissions: `rules` is a list of strings; `proxies`, `proxy-groups` and `rules` left out or set to `null` become empty lists, and `proxy-providers`, `rule-providers`, `dns`, `tun`, `sniffer`, `ntp`, `hosts` and `profile` left out or set to `null` become empty mappings; other sections are not filled in. The return value is the new profile, and returning nothing keeps the source. The script has `console` only and no file or network access. The `inbounds` and `system` permissions of `source` are then applied once to its output.

## providers

Optional directory path.

```{.yaml linenums="1"}
compose:
  providers: providers/example
```

When set, every proxy provider and rule provider the source reads from a URL or a file gets a file of its own in that directory, so the source cannot choose where the core writes.

## patch

A list of patch entries applied in order. Each entry names its place with a JSON Pointer (RFC 6901): for example, `/dns/nameserver-policy/+.lan`, with `/` in a key written as `~1`, `~` as `~0`, and the first list item as `/proxies/0`. The empty pointer is the whole profile, which only `replace` and `merge` take. A list index is a number without leading zeros that names an item already there; `-`, which RFC 6902 reads as the end of a list, is not taken; appending is done with `append`.

```{.yaml linenums="1"}
compose:
  patch:
    - { op: replace, path: /mode, value: rule }
    - { op: merge, path: /dns, value: { ipv6: false } }
    - { op: prepend, path: /rules, value: ["DOMAIN-SUFFIX,example.com,DIRECT"] }
```

| `op` | Does |
|---|---|
| `replace` | sets the value, making the mappings on the way |
| `merge` | takes a mapping and merges it as RFC 7386 does: `null` removes a key, a mapping merges, anything else replaces, an outbound reference included |
| `fill` | takes the path's value from the core's defaults and writes it only when the place is missing; an existing value, an explicit `null` included, is kept. It takes no `value`. A path with no default is an error, checked before whether the place already holds a value; the empty pointer `""` still accepts only `replace` and `merge` |
| `delete` | removes the value; a missing one is left alone |
| `prepend`, `append` | adds the items of `value` before or after those of a list |

`compose.inbounds` counts the inbounds `source.inbounds: false` suppressed after the script; a patch entry that replaces or deletes such a setting, or its parent, removes it from that count, while appending to a list does not change it. What `host-effects: false` turns off is reported separately in `hostEffects`.

Each entry may carry an `if` condition, read against the document as the entries before it left it:

```yaml
    - op: replace
      path: /dns
      value: { enable: true, enhanced-mode: fake-ip, nameserver: [223.5.5.5, "system://"] }
      if: { path: /dns/enable, is-not: true }
```

`if` takes `path` and one of `is` or `is-not`; a path that leads nowhere reads as `null`, and conditions cannot be combined. An outbound reference a patch entry wrote reads as it was written.

### Outbound References

A rule or field a patch writes may refer to outbounds by candidates; references are resolved once the whole patch has run:

```yaml
    - op: prepend
      path: /rules
      value:
        - { rule: "DOMAIN-SUFFIX,video.example", outbound: [Streaming, Proxy], otherwise: match }
    - op: replace
      path: /mesh/tailscale/dialer-proxy
      value: { outbound: [Relay] }
```

`outbound` picks, in order, the first available node, proxy group or built-in outbound that the final profile defines; `TAILSCALE` counts while Tailscale is enabled. `otherwise` names the outbound used when no candidate exists: `match` takes the target of the source's last `MATCH` rule (or `DIRECT` without one); with no `otherwise`, the rule or key is dropped. A reference may stand only as the value of a key or as an item of `/rules`, never inside another list. Only a value a patch entry writes is read as a reference; a mapping in the source or a script's output that looks the same is an ordinary value. An entry may merge into a reference or edit a path below it, such as `/rules/0/outbound/0`. After each entry, the place it edited is a reference when it is whole: a `/rules` item with `rule` and a non-empty `outbound`, or a key's value with a non-empty `outbound`; a place left with `otherwise` but no `outbound`, or a `/rules` item with `outbound` but no `rule`, fails the patch at that entry.

## host-effects

Default `true`. When `false`, the profile turns off the TUN, the external controller, `listeners`, `tunnels`, `ss-config`, `vmess-config`, `tuic-server`, the Tailscale inbound, `iptables`, `ntp.write-to-system` and `dns.listen`, whoever set them. The plain proxy ports stay, as do the certificates `tls` trusts (`source.system: false` drops a source's).

## Configuration Sources

When `-c` names a recipe file, the core runs the profile it makes; `--compose <file>` sets the recipe fields of the file over the recipe `-c` names, and when `-c` names an ordinary profile, that profile is the source. `-t -c <recipe>` only checks the profile the recipe makes; with `--document` it also prints that profile and its `digest`.

A host sets a whole recipe with `config.apply` and changes part of it with `config.compose`: a field it gives replaces the value in force, and `patch` is replaced as a whole list. A recipe set that way takes precedence over the file and `--compose` and stays in force when SIGHUP reads them again; settings a recipe turned off and references it dropped do not carry over to the next apply. `profile.preview` shows what a recipe makes without applying it and returns the same `digest` as `config.apply`; with `document: true` it also returns the profile as YAML in composed order, with `rules` last.

When a recipe makes nothing or a profile it makes does not load, the error names the step and place at fault; on a reload the running configuration stays, and at start the core runs the built-in default, which the controller can replace.
