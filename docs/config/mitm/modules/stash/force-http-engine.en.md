# force-http-engine {#http-force-http-engine}

Entries of `http.force-http-engine` are parsed into the separate list `force-http-hostname` in the module view, leaving it to the host to decide whether to apply it; the core does not apply this list directly at runtime. Each item is a host pattern that may include a port and supports `*` and `?` wildcards; when the key is omitted, no hosts are added:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

These entries mean that the host requests matching plaintext HTTP to be handled by the HTTP engine, while TLS is not decrypted; the core is only responsible here for parsing and displaying the list.
