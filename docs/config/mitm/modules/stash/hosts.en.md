# Hosts {#hosts-page}

`hosts` is a top-level domain mapping in the override that can point a domain to an IP address or another domain, or hand it to a specified DNS server or script. Keys support wildcard forms: `*` occupies only one domain label, `*.example.com` matches only one level of subdomain, and `+.example.com` matches both `example.com` itself and subdomains at any depth. When looking up, an exact domain takes precedence over wildcard entries:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

## hosts {#hosts}

The value may be a single IP, another domain as an alias, `lan`, or a list consisting only of IPs; an alias and `lan` may appear only as single values and cannot be mixed with other addresses in a list. `lan` means the machine's own LAN addresses. When one domain corresponds to several IPs, one of those addresses is chosen at random when establishing a connection; an alias domain is expanded to its actual addresses during resolution.

### `server:1.1.1.1` {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

This value sets the `nameserver-policy` for this domain, with server syntax the same as in the `dns` section; `server:` can only be used as the entire value and cannot be mixed with a target address list.

### `script:clean` {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

It hands the domain to a declared `dns` script, with the script name written after `script:`; it likewise can only be used as a single value. When the script name does not appear among any declared DNS scripts, this mapping is removed and does not enter the final Hosts configuration.
