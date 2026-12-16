# <span class="concord-new-title">mitm</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-mitm}

One host to decrypt per item, `*` wildcards allowed, port 443 when none is written; omitted, no host is added to the decryption list:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Entries join the profile's MITM `hostname` list; matching HTTPS is decrypted into the HTTP engine, where rewrites, `mock` and `script` apply to its requests and responses, while plain HTTP does not depend on this list.

## <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

A `*` port means all ports; a specific port decrypts only that port.

## <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

The `-` prefix marks an exclusion entry; that host is not decrypted.
