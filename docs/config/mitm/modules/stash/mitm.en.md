# mitm {#http-mitm}

Once MITM is enabled, matching HTTPS requests are decrypted with the configured CA and then handed to the HTTP engine. Each list item is a host pattern supporting wildcards and a port; when no port is written, it matches only 443:

```yaml
http:
  mitm:
    - "-ads.example.com"
    - "*.example.com"
    - "api.example.org:8443"
```

These entries are appended to the target configuration's MITM `hostname` list, after the configuration's own entries. Matching takes the first matching rule in list order, so an exclusion placed after a broad rule is never reached. Decrypted requests and responses can be rewritten and processed by `mock` and `script`; plaintext HTTP does not depend on this list.

## `*.example.com:*` {#mitm-host-all-ports}

A port written as `*` (or `0`) means all ports; a specific port matches only that port.

## `-ads.example.com` {#mitm-host-exclusion}

A leading `-` on the host name means exclusion. Entries match in list order, so exclusions must be placed before broader rules; otherwise the broad rule matches first and the exclusion has no effect. A port written as `*` or `0` means all ports; an omitted port matches only 443.
