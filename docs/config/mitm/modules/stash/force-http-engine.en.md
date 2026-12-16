# <span class="concord-new-title">force-http-engine</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-force-http-engine}

One host per item, written as Surge `[General]` `force-http-engine-hosts`, with optional port and `*` wildcards; omitted, no host is added:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

Matching plain HTTP enters the HTTP engine, where rewrites and scripts apply, and TLS is not decrypted; the division from [`mitm`](mitm.md) is by protocol.
