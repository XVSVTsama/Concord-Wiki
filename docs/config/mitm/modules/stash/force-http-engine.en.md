# <span class="concord-new-title">force-http-engine</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-force-http-engine}

Each entry is one host, as in Surge `[General]`'s
`force-http-engine-hosts`. Matching plain HTTP goes through the
HTTP engine, and its TLS is not decrypted:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

Type: list, each entry one host string, ports and `*` wildcards allowed. Omitted: no hosts join this list.

## <span class="concord-new-title">`mitm`</span> {#force-vs-mitm}

```yaml
http:
  mitm:
    - "*.example.com"
```

## <span class="concord-new-title">Division of `force-http-engine`</span> {#force-division}

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

`force-http-engine` decides which plain HTTP connections enter the HTTP engine, so that rewrites and scripts act on them. The division is by protocol.
