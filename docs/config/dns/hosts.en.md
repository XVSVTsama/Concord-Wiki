# hosts

```{.yaml linenums="1"}
hosts:
  '*.example.com': 127.0.0.1
  'alpha.example.com': '::1'
  test.com: [1.1.1.1, 2.2.2.2]
  baidu.com: google.com
  router.lan: lan
```

Keys support domain wildcards: `*.example.com` matches one level of subdomain, `+.example.com` matches the domain itself and all subdomains, a full domain matches only that domain, and `*` can also appear in a middle level, as in `test.*.example.com`. The `.example.com` form is not supported; such entries are skipped.

!!! note
    A full domain takes priority over wildcard domains, for example: `foo.example.com` > `*.example.com` > `+.example.com`

Values may be a string or an array:

- A single IP or an array of IPs (IPv4 and IPv6 may be mixed)
- A single domain: an alias. It must be a domain containing a `.`; resolution follows through to the target domain and continues the query there. Domain redirects do not support arrays. Aliases must not form a cycle; a cycle fails configuration loading. An entry mapping to itself is skipped, and that domain is resolved through DNS instead
- `lan`: the local interface addresses that are neither loopback nor link-local
- `script:<name>`: answered by the `dns` script of that name; if the name is not declared, the entry is skipped with a warning

`localhost` maps to `127.0.0.1` by default and can be overridden with an entry of the same name.

Whether the configured hosts are answered is controlled by [`dns.use-hosts`](./index.md#use-hosts); whether the system hosts are queried is controlled by [`dns.use-system-hosts`](./index.md#use-system-hosts).
